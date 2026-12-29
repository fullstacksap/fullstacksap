/**
 * Paper objects for cards and page headers, in the same style as the town on the landing page.
 * Not part of the site bundle: scripts/sprites/render.py takes a picture of each one.
 */
import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight,
  IcosahedronGeometry, Mesh, MeshStandardMaterial, Object3D, OrthographicCamera, Path, PCFShadowMap, PlaneGeometry, Scene, Shape, ShadowMaterial,
  SRGBColorSpace, TorusGeometry, Vector2, WebGLRenderer, Box3, Vector3,
} from "three";

const C = { white: "#fbf7ee", cream: "#ffedc9", blue: "#0070f2", deep: "#0b4db3", sky: "#74bcff", sun: "#ffc83d", coral: "#ff6f4e", mint: "#3fd6a0", green: "#23a276", lilac: "#a893ff", ink: "#1c2752", navy: "#111a3c", steel: "#9aa8d4", wood: "#c78a55" };
const mats = new Map<string, MeshStandardMaterial>();
const paper = (color: string) => mats.get(color) ?? mats.set(color, new MeshStandardMaterial({ color, roughness: 0.95, flatShading: true })).get(color)!;
const light = (color: string, k = 0.7) => new MeshStandardMaterial({ color, emissive: new Color(color), emissiveIntensity: k, roughness: 1 });
const unit = new BoxGeometry(1, 1, 1);

const add = (g: Object3D, geo: BufferGeometry, m: MeshStandardMaterial, x = 0, y = 0, z = 0) => {
  const o = new Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  g.add(o);
  return o;
};
const box = (g: Object3D, w: number, h: number, d: number, x: number, y: number, z: number, m: MeshStandardMaterial | string) => {
  const o = add(g, unit, typeof m === "string" ? paper(m) : m, x, y + h / 2, z);
  o.scale.set(w, h, d);
  return o;
};
const cyl = (g: Object3D, top: number, bottom: number, h: number, x: number, y: number, z: number, c: string, n = 18) => add(g, new CylinderGeometry(top, bottom, h, n), paper(c), x, y + h / 2, z);
const ball = (g: Object3D, r: number, x: number, y: number, z: number, m: MeshStandardMaterial | string, detail = 1) => add(g, new IcosahedronGeometry(r, detail), typeof m === "string" ? paper(m) : m, x, y, z);
const push = (points: number[][], depth: number, hole?: number[][]) => {
  const s = new Shape(points.map(([x, y]) => new Vector2(x, y)));
  if (hole) s.holes.push(new Path(hole.map(([x, y]) => new Vector2(x, y))));
  return new ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 1 }).translate(0, 0, -depth / 2);
};
const roof = (g: Object3D, w: number, h: number, d: number, x: number, y: number, z: number, c: string) => add(g, push([[-w / 2, 0], [w / 2, 0], [0, h]], d), paper(c), x, y, z);
const wheel = (g: Object3D, r: number, x: number, z: number, w = 0.3) => add(g, new CylinderGeometry(r, r, w, 14).rotateX(Math.PI / 2), paper(C.navy), x, r, z);
const cloudOf = (g: Object3D, x: number, y: number, z: number, k: number) => {
  for (const [a, b, c, r] of [[0, 0, 0, 1.5], [1.6, -0.2, 0.2, 1.15], [-1.6, -0.25, 0.1, 1.1], [0.6, 0.75, -0.3, 1.1], [2.7, -0.5, 0, 0.7], [-2.6, -0.55, 0.2, 0.68]]) ball(g, r * k, x + a * k, y + b * k, z + c * k, C.white);
};
const code = (g: Object3D, x: number, y: number, z: number, rows: [number, number, string][], step = 0.42, h = 0.2) => rows.forEach(([dx, w, c], i) => box(g, w, h, 0.05, x + dx + w / 2, y - i * step, z, light(c)));

const S = [[0, 0], [5, 0], [5, 4.25], [1.6, 4.25], [1.6, 5.4], [5, 5.4], [5, 7], [0, 7], [0, 2.75], [3.4, 2.75], [3.4, 1.6], [0, 1.6]];
const A = [[0, 0], [1.6, 0], [1.6, 2.1], [3.4, 2.1], [3.4, 0], [5, 0], [5, 5.9], [3.9, 7], [1.1, 7], [0, 5.9]];
const P = [[0, 0], [1.6, 0], [1.6, 2.3], [3.9, 2.3], [5, 3.4], [5, 5.9], [3.9, 7], [0, 7]];
const robotOf = (g: Object3D, x: number, y: number, z: number, k = 1) => {
  const r = new Group();
  r.position.set(x, y, z);
  r.scale.setScalar(k);
  g.add(r);
  box(r, 0.45, 0.6, 0.45, -0.5, 0, 0, C.steel);
  box(r, 0.45, 0.6, 0.45, 0.5, 0, 0, C.steel);
  box(r, 1.9, 1.7, 1.4, 0, 0.5, 0, "#dfe6fb");
  box(r, 2.6, 1.9, 1.9, 0, 2.4, 0, C.white);
  box(r, 2.1, 1.2, 0.08, 0, 2.75, 0.96, C.navy);
  for (const e of [-0.48, 0.48]) box(r, 0.34, 0.5, 0.08, e, 3.1, 1.01, light("#6dffce", 0.9));
  box(r, 0.1, 0.8, 0.1, 0, 4.3, 0, C.steel);
  ball(r, 0.3, 0, 5.25, 0, light("#ff7a5c", 0.5));
  box(r, 0.4, 1.35, 0.5, -1.2, 0.75, 0, C.sky);
  box(r, 0.4, 1.35, 0.5, 1.2, 0.75, 0, C.sky);
  return r;
};
const van = (g: Object3D, x: number, z: number, c: string, k = 1) => {
  const v = new Group();
  v.position.set(x, 0, z);
  v.scale.setScalar(k);
  g.add(v);
  box(v, 2.7, 1.7, 1.8, -0.5, 0.5, 0, C.white);
  box(v, 1.2, 1.2, 1.76, 1.4, 0.5, 0, c);
  box(v, 0.06, 0.55, 1.4, 2.02, 1.05, 0, C.sky);
  box(v, 0.9, 0.5, 0.06, 1.45, 1.1, 0.89, C.sky);
  box(v, 2.72, 0.32, 1.84, -0.5, 1.05, 0, c);
  box(v, 0.06, 0.24, 1.3, 2.03, 0.62, 0, light("#fff0b8", 0.5));
  for (const w of [-1.2, 1.2]) for (const s of [-0.75, 0.75]) wheel(v, 0.42, w, s);
  return v;
};

export const OBJECTS: Record<string, (g: Group) => void> = {
  "sap-basics": (g) => {
    [push(S, 2.6), push(A, 2.6, [[1.6, 3.6], [3.4, 3.6], [3.4, 5.4], [1.6, 5.4]]), push(P, 2.6, [[1.6, 3.8], [3.4, 3.8], [3.4, 5.4], [1.6, 5.4]])].forEach((geo, i) => {
      const m = new Mesh(geo, [paper([C.blue, C.sun, C.coral][i]), paper([C.deep, "#e0a51d", "#d9502f"][i])]);
      m.position.set(-8.4 + i * 5.7, 0, i * 0.5);
      m.rotation.y = [0.06, -0.05, 0.08][i];
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    });
  },
  "abap-basics": (g) => {
    box(g, 5.4, 0.5, 3.4, 0, 0, 0, C.cream);
    box(g, 5, 3.9, 3, 0, 0.7, -0.1, C.cream);
    box(g, 4.2, 2.9, 0.2, 0, 1.3, 1.42, C.navy);
    code(g, -1.75, 3.35, 1.55, [[0, 1.5, C.sky], [0.4, 2.1, C.sun], [0.4, 1.2, C.mint], [0.4, 2.5, C.coral], [0, 0.9, C.sky]]);
    box(g, 4.6, 0.35, 1.7, 0, 0, 3.2, C.white);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) box(g, 0.36, 0.14, 0.32, -1.88 + c * 0.47, 0.35, 2.68 + r * 0.45, r === 2 && c > 2 && c < 6 ? C.coral : C.steel);
    box(g, 0.5, 0.2, 0.1, 1.9, 0.9, 1.45, C.coral);
  },
  "abap-cloud": (g) => {
    cloudOf(g, 0, 1.7, 0, 1.25);
    box(g, 3.4, 2.4, 0.3, 0.2, 2.9, 0.4, C.navy);
    code(g, -1.15, 4.75, 0.6, [[0, 1.1, C.sky], [0.3, 1.8, C.mint], [0.3, 1.2, C.sun], [0, 0.7, C.sky]]);
    for (const [x, z] of [[-2.2, 2.6], [2.4, 2.2]]) box(g, 0.7, 0.7, 0.7, x, 0, z, x < 0 ? C.sun : C.coral);
  },
  cap: (g) => {
    box(g, 5.4, 3, 3.8, 0, 0, -1, C.white);
    box(g, 5.8, 0.4, 4.2, 0, 3, -1, C.blue);
    box(g, 3.4, 0.9, 0.2, 0, 3.4, 0.9, C.sun);
    for (let i = 0; i < 6; i++) box(g, 0.6, 0.12, 1, -1.5 + i * 0.6, 2, 1.35, i % 2 ? C.white : C.coral).rotation.x = 0.35;
    box(g, 2.9, 1.5, 0.1, 0, 0.35, 0.92, light("#ffd98a", 0.35));
    box(g, 0.1, 1.2, 1.3, 2.72, 1, -1.4, light("#ffd98a", 0.35));
    van(g, 1.4, 3.4, C.coral, 0.95);
  },
  fiori: (g) => {
    const p = new Group();
    g.add(p);
    p.rotation.y = 0.12;
    box(p, 3.9, 6.8, 0.7, 0, 0, 0, C.ink);
    box(p, 3.4, 6, 0.1, 0, 0.4, 0.36, C.white);
    box(p, 3.4, 0.8, 0.06, 0, 5.6, 0.42, C.blue);
    const c = [C.sun, C.mint, C.coral, C.sky, C.lilac, C.sun];
    c.forEach((x, i) => box(p, 1.35, 1.2, 0.3 + (i % 3) * 0.14, i % 2 ? 0.8 : -0.8, 3.9 - Math.floor(i / 2) * 1.5, 0.5, x));
    ball(g, 0.6, 3, 0.6, 1.4, C.coral);
    box(g, 1, 1, 1, -3, 0, 1.3, C.sun);
  },
  "integration-suite": (g) => {
    const car = (x: number, c: string, load?: string) => {
      box(g, 2.6, 0.45, 1.7, x, 0.55, 0, C.ink);
      for (const w of [-0.8, 0.8]) for (const s of [-0.72, 0.72]) wheel(g, 0.42, x + w, s, 0.2);
      if (load) {
        box(g, 2.4, 0.75, 1.5, x, 1, 0, c);
        for (let i = 0; i < 4; i++) box(g, 1.5, 0.09, 1.05, x + 0.07 * (i - 1.5), 1.75 + i * 0.14, 0, C.white).rotation.y = (i - 1.5) * 0.1;
        box(g, 0.95, 0.04, 0.14, x, 2.27, -0.15, load);
        box(g, 0.65, 0.04, 0.14, x - 0.12, 2.27, 0.15, load);
      } else {
        box(g, 1.6, 1.05, 1.3, x + 0.5, 1, 0, c);
        box(g, 1, 1.95, 1.6, x - 0.8, 1, 0, c);
        box(g, 1.3, 0.18, 1.9, x - 0.8, 2.95, 0, C.white);
        cyl(g, 0.3, 0.2, 0.8, x + 0.85, 2.05, 0, C.sun);
        box(g, 0.6, 0.7, 1.64, x - 0.8, 1.95, 0, light("#ffd98a", 0.4));
        box(g, 0.1, 0.3, 0.5, x + 1.32, 1.35, 0, light("#fff0b8", 0.6));
        ball(g, 0.42, x + 0.75, 3.6, 0, C.white);
        ball(g, 0.56, x + 0.35, 4.4, 0.1, C.white);
      }
    };
    for (let i = 0; i < 15; i++) box(g, 0.34, 0.12, 2.3, -5.6 + i * 0.8, 0, 0, C.wood);
    for (const z of [-0.72, 0.72]) box(g, 12, 0.12, 0.12, 0, 0.12, z, C.steel);
    car(3.3, C.coral);
    car(0.3, C.sun, C.coral);
    car(-2.7, C.mint, C.blue);
  },
  "business-ai": (g) => {
    robotOf(g, 0, 0, 0, 1.2);
    for (const [x, y, z, c] of [[-3, 0, 1.2, C.sun], [3, 0, 1, C.coral], [2.5, 0, 2.6, C.lilac]] as const) box(g, 0.95, 0.95, 0.95, x, y, z, c);
  },
  "ai-at-work": (g) => {
    robotOf(g, -1.6, 0, -1.4, 0.95).rotation.y = 0.35;
    box(g, 6.4, 0.3, 2.6, 0.2, 1.5, 1.1, C.wood);
    for (const [x, z] of [[-2.7, 0.1], [3.1, 0.1], [-2.7, 2.1], [3.1, 2.1]]) box(g, 0.28, 1.5, 0.28, x, 0, z, "#a9713f");
    box(g, 2.2, 0.12, 1.5, 1.1, 1.8, 1.3, C.steel);
    const lid = new Group();
    lid.position.set(1.1, 1.9, 0.55);
    lid.rotation.x = -0.22;
    g.add(lid);
    box(lid, 2.2, 1.5, 0.12, 0, 0, 0, C.navy);
    code(lid, -0.9, 1.2, 0.1, [[0, 0.8, C.sky], [0.2, 1.3, C.mint], [0.2, 0.8, C.sun]], 0.36, 0.15);
    cyl(g, 0.3, 0.26, 0.6, -1.9, 1.8, 1.6, C.coral);
  },
  "beyond-sap": (g) => {
    const fur = "#e0a860";
    box(g, 4.6, 1.9, 1.9, 0, 2.5, 0, fur);
    ball(g, 1.05, -1, 4.6, 0, fur, 0);
    ball(g, 1.05, 1, 4.6, 0, fur, 0);
    for (const x of [-1.8, 1.8]) for (const z of [-0.6, 0.6]) box(g, 0.55, 2.6, 0.55, x, 0, z, "#c98f48");
    box(g, 0.85, 2.7, 0.85, 2.7, 3.3, 0, fur).rotation.z = -0.35;
    box(g, 1.9, 1.05, 1.1, 3.9, 5.5, 0, fur);
    box(g, 0.2, 0.25, 0.06, 4, 6, 0.57, C.navy);
    for (const z of [-0.4, 0.4]) box(g, 0.25, 0.45, 0.2, 3.2, 6.5, z, "#c98f48");
    box(g, 1.7, 0.18, 2.3, 0, 4.4, 0, C.coral);
    box(g, 1.1, 1.1, 0.7, 0, 3, 1.35, C.blue);
    box(g, 1.1, 1.1, 0.7, 0, 3, -1.35, C.sun);
    box(g, 0.6, 0.04, 0.72, 0, 3.55, 1.36, C.white);
  },
  "pi-po": (g) => {
    box(g, 5.6, 2.8, 3.4, 0, 0, 0, "#d98a62");
    for (let i = 0; i < 3; i++) add(g, push([[-0.95, 0], [0.95, 0], [0.95, 1.2]], 3.4), paper(C.coral), -1.85 + i * 1.9, 2.8, 0);
    for (const [x, h] of [[-3.6, 6], [-4.9, 4.8]]) {
      cyl(g, 0.5, 0.65, h, x, 0, -0.4, C.cream);
      cyl(g, 0.56, 0.56, 0.4, x, h - 0.9, -0.4, C.coral);
    }
    ball(g, 0.55, -3.4, 6.7, -0.4, C.white);
    ball(g, 0.75, -2.7, 7.6, -0.4, C.white);
    for (let i = 0; i < 4; i++) box(g, 0.85, 1, 0.1, -1.95 + i * 1.3, 1.1, 1.72, light("#ffd98a", 0.35));
    const pipe = add(g, new TorusGeometry(1, 0.26, 8, 14, Math.PI), paper(C.steel), 3.4, 1.6, 0.8);
    pipe.rotation.y = 0.2;
    cyl(g, 0.26, 0.26, 1.6, 4.4, 0, 0.6, C.steel);
  },
  "btp-admin": (g) => {
    cyl(g, 1, 1.5, 4.6, 0, 0, 0, C.white, 8);
    cyl(g, 2.1, 1.4, 0.9, 0, 4.6, 0, C.sky, 8);
    cyl(g, 1.9, 1.9, 1.2, 0, 5.5, 0, C.navy, 8);
    for (let i = 0; i < 8; i++) {
      const w = box(g, 0.95, 0.75, 0.08, Math.sin((i + 0.5) * (Math.PI / 4)) * 1.8, 5.72, Math.cos((i + 0.5) * (Math.PI / 4)) * 1.8, light("#8fe3ff", 0.5));
      w.rotation.y = (i + 0.5) * (Math.PI / 4);
    }
    cyl(g, 1.2, 2.2, 0.6, 0, 6.7, 0, C.coral, 8);
    box(g, 0.12, 1.4, 0.12, 0, 7.3, 0, C.steel);
    ball(g, 0.24, 0, 8.8, 0, light("#ff7a5c", 0.6));
    const key = add(g, new TorusGeometry(0.75, 0.24, 8, 18), paper(C.sun), 3, 1.1, 1.9);
    key.rotation.y = 0.3;
    box(g, 2, 0.42, 0.42, 4.5, 0.9, 1.5, C.sun);
    box(g, 0.32, 0.7, 0.42, 5.1, 0.35, 1.35, C.sun);
  },
  guides: (g) => {
    box(g, 6.6, 3, 4, 0, 0, -0.6, C.white);
    roof(g, 7.2, 1.9, 4.5, 0, 3, -0.6, C.coral);
    box(g, 1.9, 4.6, 1.6, 0, 0, 1.4, "#fff9ee");
    roof(g, 2.4, 1.2, 2, 0, 4.6, 1.4, C.coral);
    box(g, 0.9, 1.5, 0.1, 0, 0, 2.22, C.blue);
    add(g, new CylinderGeometry(0.5, 0.5, 0.1, 20).rotateX(Math.PI / 2), light("#ffffff", 0.3), 0, 3.6, 2.24);
    for (const x of [-2.4, 2.4]) box(g, 0.9, 1.1, 0.1, x, 1.1, 1.42, light("#ffd98a", 0.35));
    box(g, 0.1, 2, 0.1, 0, 5.7, 1.4, C.steel);
    box(g, 0.05, 0.7, 1.1, 0, 6.9, 1.95, C.blue);
  },
  practice: (g) => {
    box(g, 7, 2.4, 3.6, 0, 0, 0, C.sky);
    box(g, 7.5, 0.35, 4.1, 0, 2.4, 0, C.white);
    for (const x of [-1.8, 1.7]) box(g, 2.3, 1.75, 0.1, x, 0, 1.82, light("#ffd98a", 0.4));
    box(g, 5.6, 3.1, 0.35, 0, 2.75, 0.2, C.navy);
    code(g, -2.35, 5.3, 0.42, [[0, 1.6, C.sky], [0.5, 2.8, C.sun], [0.5, 1.5, C.mint], [0, 1, C.sky]], 0.56, 0.27);
    box(g, 0.5, 0.5, 0.06, 2.2, 3.1, 0.42, light("#3fd6a0", 0.8));
  },
  certifications: (g) => {
    cyl(g, 1.7, 1.9, 0.6, 0, 0, 0, C.ink, 8);
    cyl(g, 1.3, 1.5, 0.8, 0, 0.6, 0, C.wood, 8);
    cyl(g, 0.35, 0.8, 1.1, 0, 1.4, 0, C.sun, 10);
    cyl(g, 1.9, 0.6, 2.7, 0, 2.5, 0, C.sun, 10);
    cyl(g, 2.05, 2.05, 0.35, 0, 5.1, 0, "#ffdc7a", 10);
    for (const s of [-1, 1]) add(g, new TorusGeometry(0.85, 0.2, 8, 14), paper(C.sun), s * 2, 4.2, 0);
    ball(g, 0.75, 0, 6.6, 0, C.coral, 0);
    box(g, 1.4, 0.55, 0.08, 0, 0.75, 1.4, C.cream);
  },
  reference: (g) => {
    const book = (y: number, c: string, turn: number, w = 5) => {
      const b = new Group();
      b.position.y = y;
      b.rotation.y = turn;
      g.add(b);
      box(b, w, 0.18, 3.5, 0, 0, 0, c);
      box(b, w - 0.35, 0.72, 3.2, 0.1, 0.18, 0, C.white);
      box(b, w, 0.18, 3.5, 0, 0.9, 0, c);
      box(b, 0.2, 1.08, 3.5, -w / 2, 0, 0, c);
    };
    book(0, C.blue, 0.1);
    book(1.1, C.coral, -0.12, 4.7);
    book(2.2, C.mint, 0.2, 4.4);
    const lens = add(g, new TorusGeometry(1.15, 0.24, 10, 24), paper(C.ink), 0.5, 5, 0.6);
    lens.rotation.y = 0.35;
    const glass = add(g, new CylinderGeometry(1.1, 1.1, 0.08, 24).rotateX(Math.PI / 2), light("#a9e4ff", 0.35), 0.5, 5, 0.6);
    glass.rotation.y = 0.35;
    box(g, 0.42, 1.9, 0.42, 1.55, 3.25, 0.2, C.sun).rotation.z = 0.75;
  },
  labs: (g) => {
    add(g, new ConeGeometry(2.5, 4.2, 14), new MeshStandardMaterial({ color: "#d9f3ff", transparent: true, opacity: 0.5, roughness: 0.3 }), 0, 2.3, 0);
    add(g, new CylinderGeometry(1.35, 2.35, 2, 14), light(C.lilac, 0.25), 0, 1.25, 0);
    cyl(g, 0.7, 0.7, 1.5, 0, 3.6, 0, "#eaf8ff", 14);
    cyl(g, 0.95, 0.95, 0.3, 0, 5.1, 0, C.white, 14);
    for (const [x, y, z, r, c] of [[0.2, 6.1, 0, 0.42, C.lilac], [-0.7, 6.9, 0.2, 0.3, C.mint], [0.7, 7.5, 0, 0.36, C.sun]] as const) ball(g, r, x, y, z, light(c, 0.3));
    cyl(g, 0.55, 0.55, 2.4, 3.4, 0, 0.9, "#eaf8ff", 12);
    cyl(g, 0.5, 0.5, 1.4, 3.4, 0.05, 0.92, C.coral, 12);
    cyl(g, 0.55, 0.55, 1.8, -3.3, 0, 1.2, "#eaf8ff", 12);
    cyl(g, 0.5, 0.5, 1.1, -3.3, 0.05, 1.22, C.sun, 12);
  },
  now: (g) => {
    box(g, 5.6, 0.7, 5, 0, 0, 0, C.white);
    const page = new Group();
    page.position.set(0, 0.7, -0.4);
    page.rotation.x = -0.28;
    g.add(page);
    box(page, 5, 5, 0.5, 0, 0, 0, C.white);
    box(page, 5, 1.3, 0.62, 0, 3.7, 0.02, C.coral);
    for (const x of [-1.4, 1.4]) box(page, 0.35, 1, 0.35, x, 4.6, 0.1, C.ink);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) box(page, 0.75, 0.75, 0.12, -1.65 + c * 1.1, 2.6 - r * 1.05, 0.3, r === 1 && c === 2 ? light(C.coral, 0.2) : r * 4 + c > 8 ? C.sky : "#d9e1f7");
    ball(g, 0.5, 3.4, 0.5, 1.6, C.mint);
  },
  "open-source": (g) => {
    box(g, 4.4, 2.7, 4.4, 0, 0, 0, "#d9a065");
    box(g, 3.9, 0.1, 3.9, 0, 2.62, 0, "#8a5f35");
    for (const [x, z, rx, rz] of [[0, 2.9, 0.5, 0], [0, -2.9, -0.5, 0], [2.9, 0, 0, -0.5], [-2.9, 0, 0, 0.5]]) {
      const f = box(g, x ? 1.5 : 4.2, 0.14, z ? 1.5 : 4.2, x, 2.5, z, "#e9b67c");
      f.rotation.set(rx, 0, rz);
    }
    box(g, 1.3, 1.3, 1.3, -0.8, 3, 0.6, C.blue).rotation.set(0.3, 0.4, 0.1);
    ball(g, 0.85, 1, 3.9, 0.4, C.coral, 0);
    add(g, new ConeGeometry(0.8, 1.7, 6), paper(C.mint), 0.1, 5.3, -0.6).rotation.z = 0.2;
    add(g, new TorusGeometry(0.62, 0.22, 8, 16), paper(C.sun), -1.3, 5.2, -0.3).rotation.y = 0.5;
    box(g, 1.2, 0.8, 0.06, 0, 1, 2.22, C.white);
  },
  blog: (g) => {
    for (let i = 0; i < 4; i++) box(g, 5.4, 0.32, 3.9, 0.1 * (i % 2), i * 0.34, 0, i % 2 ? "#ece6d8" : C.white).rotation.y = (i - 1.5) * 0.06;
    box(g, 4.4, 0.05, 0.6, 0, 1.37, -1.2, C.ink);
    box(g, 2, 0.05, 1.7, -1.2, 1.37, 0.4, C.sky);
    for (let i = 0; i < 4; i++) box(g, 1.9, 0.05, 0.18, 1.2, 1.37, -0.3 + i * 0.42, C.steel);
    const pen = new Group();
    pen.position.set(2.6, 1.7, 0.9);
    pen.rotation.set(0.25, 0, -0.5);
    g.add(pen);
    box(pen, 0.5, 3.4, 0.5, 0, 0.6, 0, C.coral);
    box(pen, 0.52, 0.5, 0.52, 0, 4, 0, C.white);
    add(pen, new ConeGeometry(0.36, 0.8, 4).rotateX(Math.PI).rotateY(Math.PI / 4), paper(C.cream), 0, 0.2, 0);
  },
  progress: (g) => {
    add(g, new ConeGeometry(4, 4.8, 7), paper(C.mint), 0, 2.4, 0);
    add(g, new ConeGeometry(1.35, 1.65, 7), paper(C.white), 0, 4.05, 0);
    add(g, new ConeGeometry(2.4, 2.9, 6), paper(C.green), 3.2, 1.45, 1);
    box(g, 0.14, 2.4, 0.14, 0, 4.6, 0, C.ink);
    box(g, 1.7, 1, 0.1, 0.9, 5.9, 0, C.coral);
    for (const [x, z] of [[-3.6, 2.4], [-2.4, 3.4], [4.8, 2.8]]) add(g, new ConeGeometry(0.6, 1.5, 6), paper("#2fae7f"), x, 0.75, z);
  },
};

const SUN = new Vector3(-7, 20, 9);

/** Draws one object, fitted to the picture, with a soft shadow under it. */
export function draw(name: string, canvas: HTMLCanvasElement, w: number, h: number) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setSize(w, h, false);
  const scene = new Scene();
  const g = new Group();
  OBJECTS[name](g);
  scene.add(g);
  const floor = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.2, color: "#0b1233" }));
  floor.receiveShadow = true;
  scene.add(floor, new AmbientLight("#ffffff", 0.95), new HemisphereLight("#ffffff", "#c7d6f5", 1));
  const sun = new DirectionalLight("#fff3dc", 2.5);
  sun.position.copy(SUN);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  scene.add(sun);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  camera.position.set(34, 28, 44);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  g.updateMatrixWorld(true);
  const size = new Box3();
  const p = new Vector3();
  g.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      const shadow = p.clone().addScaledVector(SUN, -p.y / SUN.y); // where its shadow falls, so the picture never cuts it
      size.expandByPoint(p.applyMatrix4(camera.matrixWorldInverse)).expandByPoint(shadow.applyMatrix4(camera.matrixWorldInverse));
    }
  });
  const [cx, cy] = [(size.min.x + size.max.x) / 2, (size.min.y + size.max.y) / 2];
  const half = Math.max((size.max.x - size.min.x) / 2 / (w / h), (size.max.y - size.min.y) / 2) * 1.05;
  Object.assign(camera, { left: cx - half * (w / h), right: cx + half * (w / h), top: cy + half, bottom: cy - half });
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
