"use client";

// Restored from the original landing page (commit 4fd2d38), now the centre of the hero network.

import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { Transition } from "motion/react";
import { motion, useReducedMotion, useSpring } from "motion/react";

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
const DX = 22;
const DY = 22;
/** How far the front face sinks into the block when pressed (0..1 of depth). */
const PRESS = 0.55;

const W = (WORD.length * 3 + (WORD.length - 1) * GAP) * CELL;
const H = 5 * CELL;
const VIEW_X = 0;
const VIEW_Y = -DY;
const VIEW_W = W + DX;
const VIEW_H = H + DY;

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
  const walls: { a: Point; b: Point; order: number }[] = [];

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
      });
    });
  }

  walls.sort((x, y) => x.order - y.order);

  const face = rings
    .map((ring) => `M${ring.map((p) => front(p, index).join(" ")).join("L")}Z`)
    .join("");

  return {
    face,
    walls: walls.map(({ a, b }) => ({
      key: `${a.join(",")}-${b.join(",")}`,
      variants: {
        normal: { d: wallPath(a, b, 0) },
        pressed: { d: wallPath(a, b, PRESS) },
      },
    })),
  };
}

const LETTERS = WORD.map((letter, index) => ({
  letter,
  ...buildLetter(letter, index),
}));

const FACE_VARIANTS = {
  normal: { x: 0, y: 0 },
  pressed: { x: DX * PRESS, y: -DY * PRESS },
};

// Dashed guide lines through the corners of the word's footprint. The
// horizontals run from the page edge to roughly the width of the headline.
const GUIDE_START = -80;
const GUIDE_END = Math.round(VIEW_W * 1.45);
const GUIDES = [
  `M${GUIDE_START} ${H}L${GUIDE_END} ${H}`,
  `M${GUIDE_START} ${-DY}L${GUIDE_END} ${-DY}`,
];

// Sparks that fly off the block when it lights up.
const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);
  const dist = 150 + ((i * 53) % 90);
  return { angle, dist, delay: (i % 5) * 0.025 };
});

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
};

/**
 * "SAP" in blueprint style, seen straight on. Hover to move the blue glow,
 * click to press. Pass `pressed` to hold the press (keyboard activation).
 *
 * Needs `--background` / `--foreground` / `--brand-text` tokens (this repo's
 * globals.css) and Tailwind v4 for the arbitrary-property classes.
 */
export function SapMark({
  onPress,
  className,
  pressed = false,
  lit = false,
}: {
  onPress?: () => void;
  className?: string;
  /** Holds the block pressed in. */
  pressed?: boolean;
  /** Lights the block up like a lamp and throws a burst of sparks. */
  lit?: boolean;
}) {
  const id = useId();
  const ids = {
    hatch: `sap-hatch-${id}`,
    glow: `sap-glow-${id}`,
    wallGlow: `sap-wall-glow-${id}`,
  };

  const ref = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const wasLit = useRef(false);
  useEffect(() => {
    if (lit && !wasLit.current && !reduceMotion) setBurst((b) => b + 1);
    wasLit.current = lit;
  }, [lit, reduceMotion]);

  const cx = useSpring(-9999, { stiffness: 300, damping: 30, mass: 0.1 });
  const cy = useSpring(-9999, { stiffness: 300, damping: 30, mass: 0.1 });

  function onPointerMove(e: PointerEvent<SVGSVGElement>) {
    if (reduceMotion || e.pointerType === "touch" || !ref.current) return;
    const ctm = ref.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    cx.set(p.x);
    cy.set(p.y);
  }

  function onPointerLeave() {
    cx.set(-9999);
    cy.set(-9999);
  }

  return (
    <motion.svg
      ref={ref}
      className={[
        "block h-auto w-full touch-manipulation overflow-visible",
        "[--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))]",
        "[--guide:color-mix(in_oklab,var(--foreground)_16%,var(--background))]",
        "[--glow:var(--brand-text)]",
        lit
          ? "[--face:color-mix(in_oklab,var(--primary)_26%,var(--background))] [--wallfill:color-mix(in_oklab,var(--primary)_14%,var(--background))] [--wall:color-mix(in_oklab,var(--brand-text)_80%,var(--background))] [--stroke:#fff]"
          : "[--face:var(--background)] [--wallfill:var(--background)] [--wall:color-mix(in_oklab,var(--foreground)_38%,var(--background))] [--stroke:var(--foreground)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        filter: lit
          ? "drop-shadow(0 0 10px rgb(0 112 242 / 0.7)) drop-shadow(0 0 30px rgb(0 112 242 / 0.4))"
          : "drop-shadow(0 0 0 rgb(0 112 242 / 0))",
        transition: reduceMotion ? "none" : "filter 350ms ease",
      }}
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      // Starts pressed so the letters rise into place on load.
      initial={reduceMotion ? "normal" : "pressed"}
      animate={pressed ? "pressed" : "normal"}
      whileTap="pressed"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onTap={() => onPress?.()}
    >
      <defs>
        <pattern
          id={ids.hatch}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        {/* Front face: white outline, blue around the cursor. Walls: dimmer
            outline that also goes blue near the cursor. */}
        <motion.radialGradient
          id={ids.glow}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" style={{ stopColor: "var(--glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--stroke)" }} />
        </motion.radialGradient>
        <motion.radialGradient
          id={ids.wallGlow}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" style={{ stopColor: "var(--glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--wall)" }} />
        </motion.radialGradient>
      </defs>

      <g stroke="var(--guide)" strokeWidth="1" strokeDasharray="4 2">
        {GUIDES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {LETTERS.map(({ letter, face, walls }) => (
        <g key={letter}>
          {walls.map(({ key, variants }) => (
            <motion.path
              key={key}
              variants={variants}
              transition={transition}
              fill="var(--wallfill)"
              style={{ transition: "fill 300ms ease" }}
              stroke={`url(#${ids.wallGlow})`}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          ))}

          {/* The hatch sits inside the moving group so it travels with the face. */}
          <motion.g variants={FACE_VARIANTS} transition={transition}>
            <path
              d={face}
              fill="var(--face)"
              fillRule="evenodd"
              style={{ transition: "fill 300ms ease" }}
            />
            <path d={face} fill={`url(#${ids.hatch})`} fillRule="evenodd" />
            <path
              d={face}
              stroke={`url(#${ids.glow})`}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </motion.g>
        </g>
      ))}

      {burst > 0 && (
        <g key={burst} pointerEvents="none">
          <motion.circle
            cx={W / 2}
            cy={H / 2}
            fill="none"
            stroke="var(--brand-text)"
            strokeWidth={2}
            initial={{ r: 30, opacity: 0.9 }}
            animate={{ r: W * 0.6, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          {SPARKS.map((sp, i) => (
            <motion.circle
              key={i}
              fill="var(--brand-text)"
              initial={{ cx: W / 2, cy: H / 2, r: 4, opacity: 1 }}
              animate={{
                cx: W / 2 + Math.cos(sp.angle) * sp.dist * 1.5,
                cy: H / 2 + Math.sin(sp.angle) * sp.dist,
                r: 0.6,
                opacity: 0,
              }}
              transition={{ duration: 0.75, ease: "easeOut", delay: sp.delay }}
            />
          ))}
        </g>
      )}
    </motion.svg>
  );
}
