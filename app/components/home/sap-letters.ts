/* "SAP" as extruded block letters seen straight on: the front face is upright
   and level with the text, and the depth runs back toward the top right, so
   you see the front plus the top and right walls (no isometric lean).

   Each letter is a rectilinear polygon on a 3x5 pixel grid. `u` runs along the
   reading direction, `v` runs up the letter. Outer rings run counter-clockwise
   and holes clockwise, so the outward normal of an edge is always to the right
   of the walking direction. */

type Point = readonly [number, number];
type Ring = readonly Point[];

const GLYPHS: Record<"S" | "A" | "P", readonly Ring[]> = {
  S: [[[0,0],[3,0],[3,3],[1,3],[1,4],[3,4],[3,5],[0,5],[0,2],[2,2],[2,1],[0,1]]],
  A: [
    [[0,0],[1,0],[1,2],[2,2],[2,0],[3,0],[3,5],[0,5]],
    [[1,3],[1,4],[2,4],[2,3]],
  ],
  P: [
    [[0,0],[1,0],[1,2],[3,2],[3,5],[0,5]],
    [[1,3],[1,4],[2,4],[2,3]],
  ],
};

const WORD = ["S", "A", "P"] as const;
const CELL = 40;
const GAP = 1; // blank columns between letters
/** Extrusion vector (screen space): depth runs up and to the right. */
export const DX = 22;
export const DY = 22;
/** How far the front face sinks into the block when pressed (0..1 of depth). */
export const PRESS = 0.55;

export const W = (WORD.length * 3 + (WORD.length - 1) * GAP) * CELL;
export const H = 5 * CELL;
export const VIEW_X = 0;
export const VIEW_Y = -DY;
export const VIEW_W = W + DX;
export const VIEW_H = H + DY;

const round = (n: number) => Math.round(n * 100) / 100;

/** Grid (u, v) of letter `index` -> screen (x, y) on the front plane. */
function front([u, v]: Point, index: number): Point {
  return [(u + index * (3 + GAP)) * CELL, (5 - v) * CELL];
}

function wallPath(a: Point, b: Point, s: number) {
  // Front edge sits `s` of the way back; the back edge is fixed at full depth.
  const fa = [a[0] + DX * s, a[1] - DY * s];
  const fb = [b[0] + DX * s, b[1] - DY * s];
  return `M${round(fa[0])} ${round(fa[1])}L${round(fb[0])} ${round(fb[1])}L${round(b[0] + DX)} ${round(b[1] - DY)}L${round(a[0] + DX)} ${round(a[1] - DY)}Z`;
}

function buildLetter(letter: keyof typeof GLYPHS, index: number) {
  const rings = GLYPHS[letter];
  const walls: { a: Point; b: Point; order: number; top: boolean }[] = [];

  for (const ring of rings) {
    ring.forEach((p0, i) => {
      const p1 = ring[(i + 1) % ring.length];
      const nu = p1[1] - p0[1];
      const nv = -(p1[0] - p0[0]);
      // Depth runs up-right, so only walls facing up or right are visible.
      if (nu + nv <= 0) return;
      walls.push({
        a: front(p0, index),
        b: front(p1, index),
        order: (p0[0] + p1[0]) / 2 + (p0[1] + p1[1]) / 2,
        top: nv > 0,
      });
    });
  }

  walls.sort((x, y) => x.order - y.order);

  const face = rings
    .map((ring) => `M${ring.map((p) => front(p, index).join(" ")).join("L")}Z`)
    .join("");

  return {
    face,
    walls: walls.map(({ a, b, top }) => ({
      top,
      key: `${a.join(",")}-${b.join(",")}`,
      variants: {
        normal: { d: wallPath(a, b, 0) },
        pressed: { d: wallPath(a, b, PRESS) },
      },
    })),
  };
}

export const LETTERS = WORD.map((letter, index) => ({
  letter,
  ...buildLetter(letter, index),
}));
