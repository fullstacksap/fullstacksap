import {
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  Line,
  LineDashedMaterial,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  OrthographicCamera,
  Path,
  PCFShadowMap,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

/** A place in town. `at` is where its label floats. */
export type Place = { id: string; at: [number, number, number] };

export const PLACES: Place[] = [
  { id: "guides", at: [-14.2, 6.6, -3.2] },
  { id: "certify", at: [-9.6, 10.4, -10.2] },
  { id: "ai", at: [1.2, 8.2, -10.4] },
  { id: "labs", at: [13.4, 5.2, -8.4] },
  { id: "reference", at: [14.6, 4.6, 2.2] },
  { id: "practice", at: [8.4, 4.6, 9.4] },
  { id: "integration", at: [-2.6, 3.5, 9.2] },
  { id: "homecrew", at: [-13, 4.3, 7.4] },
];

export type Town = {
  power(on: boolean): void;
  theme(dark: boolean): void;
  resize(width: number, height: number, focus: number): void;
  pointer(x: number, y: number): "sap" | string | null;
  labels(update: (id: string, x: number, y: number) => void): void;
  run(on: boolean): void;
  dispose(): void;
};

const PAPER = { white: "#f7f3ea", blue: "#0070f2", sky: "#6cb6ff", sun: "#ffc83d", coral: "#ff6f4e", mint: "#3fd6a0", lilac: "#a893ff", ink: "#22305c", wood: "#c78a55" };

/** Each thing that lights up has a delay, so the light runs through town like a wave. */
type Glow = { material: MeshStandardMaterial | MeshBasicMaterial; delay: number; max: number; level: number };

export function createTown(canvas: HTMLCanvasElement, { still }: { still: boolean }): Town {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new OrthographicCamera(-20, 20, 14, -14, 0.1, 160);
  const world = new Group();
  scene.add(world);

  const ambient = new AmbientLight("#ffffff", 0.5);
  const hemi = new HemisphereLight("#bcd4ff", "#1a2350", 0.8);
  const sun = new DirectionalLight("#ffffff", 2);
  sun.position.set(-14, 26, 16);
  sun.castShadow = true;
  const small = window.innerWidth < 768;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -24, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(ambient, hemi, sun);

  /* ── paper and helpers ── */
  const materials = new Map<string, MeshStandardMaterial>();
  const paper = (color: string) => {
    let m = materials.get(color);
    if (!m) materials.set(color, (m = new MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, flatShading: true })));
    return m;
  };
  const glows: Glow[] = [];
  const glow = (color: string, off: string, delay: number, max = 1) => {
    const material = new MeshStandardMaterial({ color: off, emissive: new Color(color), emissiveIntensity: 0, roughness: 1 });
    glows.push({ material, delay, max, level: 0 });
    return material;
  };
  const geometries: BufferGeometry[] = [];
  const keep = <T extends BufferGeometry>(g: T) => (geometries.push(g), g);
  const unit = keep(new BoxGeometry(1, 1, 1));

  const add = (parent: Object3D, geometry: BufferGeometry, material: MeshStandardMaterial | MeshBasicMaterial, x: number, y: number, z: number, shadow = true) => {
    const m = new Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = shadow;
    parent.add(m);
    return m;
  };
  /** A box that stands on y, not one that is centred on it. */
  const box = (parent: Object3D, w: number, h: number, d: number, x: number, y: number, z: number, material: MeshStandardMaterial | MeshBasicMaterial, shadow = true) => {
    const m = add(parent, unit, material, x, y + h / 2, z, shadow);
    m.scale.set(w, h, d);
    return m;
  };
  /** Folded roof: a triangle pushed through the depth of the house. */
  const roof = (parent: Object3D, w: number, h: number, d: number, x: number, y: number, z: number, material: MeshStandardMaterial) => {
    const s = new Shape([new Vector2(-w / 2, 0), new Vector2(w / 2, 0), new Vector2(0, h)]);
    const g = keep(new ExtrudeGeometry(s, { depth: d, bevelEnabled: false }));
    g.translate(0, 0, -d / 2);
    return add(parent, g, material, x, y, z);
  };
  const place = (id: string, x: number, z: number, turn = 0) => {
    const g = new Group();
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    g.userData.id = id;
    world.add(g);
    return g;
  };
  const windows = (parent: Object3D, cols: number, rows: number, x: number, y: number, z: number, gap: number, size: number, side: "z" | "x", delay: number) => {
    const m = glow("#ffcf6b", "#31406f", delay, 1.25);
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const o = (c - (cols - 1) / 2) * gap;
        if (side === "z") box(parent, size, size * 1.25, 0.06, x + o, y + r * gap * 1.25, z, m, false);
        else box(parent, 0.06, size * 1.25, size, x, y + r * gap * 1.25, z + o, m, false);
      }
  };

  /* ── ground ── */
  const groundTop = new MeshStandardMaterial({ roughness: 1 });
  const groundSide = new MeshStandardMaterial({ roughness: 1, flatShading: true });
  const lawn = new MeshStandardMaterial({ roughness: 1 });
  const board = (w: number, d: number, r: number, h: number, y: number, top: MeshStandardMaterial, side: MeshStandardMaterial) => {
    const s = new Shape();
    const [a, b] = [w / 2, d / 2];
    s.moveTo(-a + r, -b).lineTo(a - r, -b).quadraticCurveTo(a, -b, a, -b + r).lineTo(a, b - r).quadraticCurveTo(a, b, a - r, b).lineTo(-a + r, b).quadraticCurveTo(-a, b, -a, b - r).lineTo(-a, -b + r).quadraticCurveTo(-a, -b, -a + r, -b);
    const g = keep(new ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 10 }));
    g.rotateX(-Math.PI / 2);
    const m = new Mesh(g, [top, side]);
    m.position.y = y;
    m.receiveShadow = true;
    world.add(m);
  };
  board(37, 29, 3.4, 0.9, -0.9, groundTop, groundSide);
  board(38.6, 30.6, 4, 0.5, -1.5, groundSide, groundSide);
  board(17.4, 8.2, 2.4, 0.08, 0, lawn, lawn);

  /* ── S A P: the switch ── */
  const letter = (points: number[][], hole?: number[][]) => {
    const s = new Shape(points.map(([x, y]) => new Vector2(x, y)));
    if (hole) s.holes.push(new Path(hole.map(([x, y]) => new Vector2(x, y))));
    const g = keep(new ExtrudeGeometry(s, { depth: 2.9, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 1 }));
    g.translate(0, 0, -1.45);
    return g;
  };
  const LETTERS = [
    letter([[0, 0], [5, 0], [5, 4.25], [1.6, 4.25], [1.6, 5.4], [5, 5.4], [5, 7], [0, 7], [0, 2.75], [3.4, 2.75], [3.4, 1.6], [0, 1.6]]),
    letter([[0, 0], [1.6, 0], [1.6, 2.1], [3.4, 2.1], [3.4, 0], [5, 0], [5, 5.9], [3.9, 7], [1.1, 7], [0, 5.9]], [[1.6, 3.6], [3.4, 3.6], [3.4, 5.4], [1.6, 5.4]]),
    letter([[0, 0], [1.6, 0], [1.6, 2.3], [3.9, 2.3], [5, 3.4], [5, 5.9], [3.9, 7], [0, 7]], [[1.6, 3.8], [3.4, 3.8], [3.4, 5.4], [1.6, 5.4]]),
  ];
  const sap = new Group();
  sap.userData.id = "sap";
  world.add(sap);
  const letters = LETTERS.map((g, i) => {
    const front = new MeshStandardMaterial({ color: "#1b7dff", emissive: new Color("#1f86ff"), emissiveIntensity: 0, roughness: 0.75 });
    const side = new MeshStandardMaterial({ color: "#0a4fb4", emissive: new Color("#0b57c9"), emissiveIntensity: 0, roughness: 0.9 });
    glows.push({ material: front, delay: i * 0.09, max: 0.55, level: 0 }, { material: side, delay: i * 0.09, max: 0.35, level: 0 });
    const m = new Mesh(g, [front, side]);
    m.scale.setScalar(0.86);
    m.position.set(-7.55 + i * 5.05, 0.1, -0.4);
    m.castShadow = m.receiveShadow = true;
    sap.add(m);
    return m;
  });

  /* ── railway ── */
  const corner = (cx: number, cz: number, r: number, from: number) => Array.from({ length: 5 }, (_, i) => new Vector3(cx + Math.cos(from + (i / 4) * (Math.PI / 2)) * r, 0, cz + Math.sin(from + (i / 4) * (Math.PI / 2)) * r));
  const [RX, RZ, RR] = [10.8, 6.3, 2.8];
  const track = new CatmullRomCurve3(
    [
      new Vector3(-3, 0, -RZ), new Vector3(3, 0, -RZ), ...corner(RX - RR, -RZ + RR, RR, -Math.PI / 2),
      new Vector3(RX, 0, 0), ...corner(RX - RR, RZ - RR, RR, 0),
      new Vector3(3, 0, RZ), new Vector3(-3, 0, RZ), ...corner(-RX + RR, RZ - RR, RR, Math.PI / 2),
      new Vector3(-RX, 0, 0), ...corner(-RX + RR, -RZ + RR, RR, Math.PI),
    ],
    true,
    "catmullrom",
    0.4
  );
  const LENGTH = track.getLength();
  {
    const n = Math.floor(LENGTH / 0.62);
    const sleepers = new InstancedMesh(unit, paper("#8a6a4c"), n);
    const m = new Matrix4();
    const q = new Quaternion();
    const up = new Vector3(0, 0, 1);
    for (let i = 0; i < n; i++) {
      const p = track.getPointAt(i / n);
      q.setFromUnitVectors(up, track.getTangentAt(i / n).normalize());
      sleepers.setMatrixAt(i, m.compose(new Vector3(p.x, 0.05, p.z), q, new Vector3(1.35, 0.1, 0.24)));
    }
    sleepers.receiveShadow = true;
    world.add(sleepers);
    for (const side of [-0.42, 0.42]) {
      const pts = Array.from({ length: 160 }, (_, i) => {
        const p = track.getPointAt(i / 160);
        const t = track.getTangentAt(i / 160);
        return new Vector3(p.x - t.z * side, 0.17, p.z + t.x * side);
      });
      add(world, keep(new TubeGeometry(new CatmullRomCurve3(pts, true), 320, 0.055, 4, true)), paper("#aab4d6"), 0, 0, 0);
    }
  }

  /* ── train: an engine and three documents ── */
  const wheels = keep(new CylinderGeometry(0.24, 0.24, 1.02, 10).rotateX(Math.PI / 2));
  const wagon = (color: string, load?: string) => {
    const g = new Group();
    world.add(g);
    box(g, 1.7, 0.36, 1.05, 0, 0.42, 0, paper(PAPER.ink));
    for (const x of [-0.5, 0.5]) add(g, wheels, paper("#39477a"), x, 0.4, 0);
    if (load) {
      box(g, 1.6, 0.42, 0.95, 0, 0.78, 0, paper(color));
      for (let i = 0; i < 3; i++) box(g, 0.95, 0.05, 0.66, 0.06 * (i - 1), 1.2 + i * 0.09, 0.03 * (i - 1), paper(PAPER.white)).rotation.y = (i - 1) * 0.12;
      box(g, 0.62, 0.02, 0.09, 0, 1.45, -0.1, paper(load), false);
      box(g, 0.42, 0.02, 0.09, -0.1, 1.45, 0.1, paper(load), false);
    } else {
      box(g, 1.05, 0.62, 0.82, 0.3, 0.78, 0, paper(color));
      box(g, 0.66, 1.15, 0.98, -0.5, 0.78, 0, paper(color));
      box(g, 0.86, 0.12, 1.16, -0.5, 1.93, 0, paper(PAPER.white));
      add(g, keep(new CylinderGeometry(0.16, 0.12, 0.5, 8)), paper(PAPER.sun), 0.55, 1.62, 0);
      box(g, 0.08, 0.2, 0.3, 0.86, 0.98, 0, glow("#fff0b8", "#5b688f", 0.35, 2), false);
      box(g, 0.36, 0.42, 1.0, -0.5, 1.3, 0, glow("#ffcf6b", "#31406f", 0.35, 1.2), false);
    }
    return g;
  };
  const train = [wagon(PAPER.coral), wagon(PAPER.sun, PAPER.coral), wagon(PAPER.mint, PAPER.blue), wagon(PAPER.lilac, PAPER.sun)];
  const smoke = Array.from({ length: 5 }, () => {
    const m = new MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0 });
    return add(world, keep(new IcosahedronGeometry(0.26, 0)), m, 0, -5, 0, false);
  });

  /* ── the places ── */
  // Guides: a school.
  {
    const g = place("guides", -14.2, -3.2);
    box(g, 4.4, 2.7, 6.2, 0, 0, 0, paper(PAPER.white));
    roof(g, 5, 1.5, 6.6, 0, 2.7, 0, paper(PAPER.coral));
    windows(g, 4, 1, 2.23, 1, -0.1, 1.35, 0.62, "x", 0.5);
    box(g, 1.5, 3.9, 1.7, 1.9, 0, 0, paper("#fff9ee"));
    roof(g, 1.9, 0.9, 2.1, 1.9, 3.9, 0, paper(PAPER.coral));
    box(g, 0.06, 1.3, 0.8, 2.68, 0, 0, paper(PAPER.blue), false);
    box(g, 0.06, 0.6, 0.6, 2.68, 2.5, 0, glow("#ffffff", "#c9d3ee", 0.55, 0.9), false);
    box(g, 0.08, 2, 0.08, 1.9, 4.6, 0, paper("#9aa6cc"));
  }
  // Certifications: a clock tower.
  const hands: Mesh[] = [];
  {
    const g = place("certify", -9.6, -10.2);
    box(g, 2.6, 6.4, 2.6, 0, 0, 0, paper("#ffe3b3"));
    box(g, 3, 0.35, 3, 0, 6.4, 0, paper(PAPER.white));
    box(g, 2.3, 1.7, 2.3, 0, 6.75, 0, paper("#ffd58f"));
    add(g, keep(new ConeGeometry(2.1, 1.9, 4).rotateY(Math.PI / 4)), paper(PAPER.lilac), 0, 9.4, 0);
    const face = keep(new CylinderGeometry(0.72, 0.72, 0.08, 24).rotateX(Math.PI / 2));
    add(g, face, glow("#fff6d8", "#d9dff2", 0.7, 0.9), 0, 7.6, 1.18, false);
    for (const [len, wide] of [[0.52, 0.09], [0.36, 0.12]]) {
      const hand = keep(new BoxGeometry(wide, len, 0.05).translate(0, len / 2 - 0.05, 0));
      hands.push(add(g, hand, paper(PAPER.ink), 0, 7.6, 1.25, false));
    }
    windows(g, 2, 3, 0, 1.6, 1.32, 0.95, 0.5, "z", 0.72);
    windows(g, 2, 3, 1.32, 1.6, 0, 0.95, 0.5, "x", 0.78);
  }
  // AI: a robot on a hill.
  const robot = new Group();
  const eyes: Mesh[] = [];
  {
    const g = place("ai", 1.2, -10.6);
    add(g, keep(new CylinderGeometry(2, 2.7, 0.9, 9)), paper(PAPER.mint), 0, 0.45, 0);
    g.add(robot);
    robot.position.y = 0.9;
    box(robot, 1.9, 1.7, 1.4, 0, 0.5, 0, paper("#dfe6fb"));
    box(robot, 0.4, 0.6, 0.4, -0.5, 0, 0, paper("#9aa6cc"));
    box(robot, 0.4, 0.6, 0.4, 0.5, 0, 0, paper("#9aa6cc"));
    box(robot, 2.5, 1.8, 1.8, 0, 2.45, 0, paper(PAPER.white));
    box(robot, 2, 1.1, 0.06, 0, 2.8, 0.92, paper("#16204a"), false);
    const eye = glow("#6dffce", "#3a4a80", 0.9, 1.8);
    for (const x of [-0.45, 0.45]) eyes.push(box(robot, 0.3, 0.44, 0.06, x, 3.1, 0.97, eye, false));
    box(robot, 0.1, 0.8, 0.1, 0, 4.25, 0, paper("#9aa6cc"));
    add(robot, keep(new IcosahedronGeometry(0.28, 1)), glow("#ff8a6b", "#a9546a", 0.95, 1.6), 0, 5.2, 0);
    box(robot, 0.35, 1.3, 0.45, -1.2, 0.8, 0, paper(PAPER.sky));
    box(robot, 0.35, 1.3, 0.45, 1.2, 0.8, 0, paper(PAPER.sky));
  }
  // Labs: a glass dome.
  const bubbles: Mesh[] = [];
  {
    const g = place("labs", 13.4, -8.4);
    add(g, keep(new CylinderGeometry(2.9, 3.1, 0.9, 14)), paper(PAPER.white), 0, 0.45, 0);
    const glass = new MeshStandardMaterial({ color: "#9fe8ff", emissive: new Color("#2fb6ff"), emissiveIntensity: 0, transparent: true, opacity: 0.34, roughness: 0.2 });
    glows.push({ material: glass, delay: 1, max: 0.55, level: 0 });
    add(g, keep(new SphereGeometry(2.6, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2)), glass, 0, 0.9, 0, false);
    add(g, keep(new ConeGeometry(0.85, 1.3, 12)), glow("#c08bff", "#6f62b8", 1.05, 1.1), 0, 1.55, 0);
    add(g, keep(new CylinderGeometry(0.22, 0.22, 0.7, 10)), paper(PAPER.white), 0, 2.35, 0);
    for (let i = 0; i < 4; i++) bubbles.push(add(g, keep(new IcosahedronGeometry(0.13 + i * 0.03, 1)), glow("#e4c6ff", "#8f83c9", 1.1, 1.3), 0, 0, 0, false));
    box(g, 1.1, 1.3, 0.3, 0.2, 0, 3, paper(PAPER.lilac));
  }
  // Reference: a library with a departure board.
  {
    const g = place("reference", 14.6, 2.2);
    box(g, 4, 2.4, 5, 0, 0, 0, paper("#fff0d2"));
    box(g, 4.5, 0.35, 5.5, 0, 2.4, 0, paper(PAPER.mint));
    for (const z of [-1.9, -0.65, 0.65, 1.9]) box(g, 0.3, 2.3, 0.3, 2.25, 0, z, paper(PAPER.white));
    const flap = glow("#ffd34d", "#4a5688", 1.2, 1.5);
    box(g, 3.2, 1.4, 0.16, -0.1, 2.9, 2.2, paper("#16204a"));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) if ((r * 7 + c * 3) % 5) box(g, 0.34, 0.24, 0.05, -1.35 + c * 0.5, 3.1 + r * 0.38, 2.31, flap, false);
    windows(g, 3, 1, 0, 0.9, 2.53, 1.1, 0.62, "z", 1.15);
  }
  // Practice: a workshop with a screen on top.
  const lines: Mesh[] = [];
  {
    const g = place("practice", 8.4, 9.6);
    box(g, 5.4, 1.9, 3, 0, 0, 0, paper(PAPER.sky));
    box(g, 5.8, 0.25, 3.4, 0, 1.9, 0, paper(PAPER.white));
    box(g, 1.7, 1.35, 0.08, -1.4, 0, 1.52, glow("#ffcf6b", "#31406f", 0.6, 1), false);
    box(g, 1.7, 1.35, 0.08, 1.2, 0, 1.52, glow("#ffcf6b", "#31406f", 0.65, 1), false);
    box(g, 4.2, 2.1, 0.22, 0, 2.15, 0.2, paper("#16204a"));
    const c = ["#6cb6ff", "#ffc83d", "#3fd6a0", "#ff9d85"];
    [[0, 1.5], [0.35, 2.2], [0.35, 1.2], [0, 0.8]].forEach(([x, w], i) => {
      const bar = keep(new BoxGeometry(1, 0.2, 0.05).translate(0.5, 0, 0));
      const m = add(g, bar, glow(c[i], "#3a4a80", 0.75 + i * 0.12, 1.4), -1.8 + x, 3.85 - i * 0.42, 0.34, false);
      m.scale.x = w;
      m.userData.width = w;
      lines.push(m);
    });
  }
  // Integration: the station by the track.
  {
    const g = place("integration", -2.6, 9);
    box(g, 6.4, 0.35, 2.2, 0, 0, -0.5, paper("#d7def5"));
    for (const x of [-2.6, 0, 2.6]) box(g, 0.18, 1.8, 0.18, x, 0.35, -0.5, paper(PAPER.white));
    roof(g, 2.6, 0.7, 6.6, 0, 2.1, -0.5, paper(PAPER.sun)).rotation.y = Math.PI / 2;
    box(g, 1.9, 0.5, 0.1, 0, 1.55, 0.35, glow("#ffffff", "#c9d3ee", 0.45, 0.8), false);
    box(g, 0.9, 0.35, 0.35, 1.5, 0.35, -0.2, paper(PAPER.wood));
  }
  // HomeCrew: the branch and its vans.
  {
    const g = place("homecrew", -13, 7.4);
    box(g, 4.2, 2.4, 3.4, 0, 0, 0, paper(PAPER.white));
    box(g, 4.5, 0.3, 3.7, 0, 2.4, 0, paper(PAPER.blue));
    box(g, 2.6, 0.62, 0.14, 0, 2.75, 1.3, paper(PAPER.sun));
    for (let i = 0; i < 5; i++) box(g, 0.5, 0.1, 0.8, -1.2 + i * 0.5, 1.55, 2.05, paper(i % 2 ? PAPER.white : PAPER.coral)).rotation.x = 0.35;
    box(g, 2.3, 1.1, 0.06, 0, 0.3, 1.72, glow("#ffcf6b", "#31406f", 0.55, 1), false);
    windows(g, 2, 1, 2.13, 1, 0, 1.2, 0.6, "x", 0.6);
  }
  const vans = [PAPER.coral, PAPER.sky].map((color) => {
    const g = new Group();
    world.add(g);
    box(g, 1.35, 0.85, 0.9, -0.25, 0.28, 0, paper(PAPER.white));
    box(g, 0.6, 0.6, 0.88, 0.7, 0.28, 0, paper(color));
    box(g, 1.37, 0.16, 0.92, -0.25, 0.55, 0, paper(color), false);
    for (const x of [-0.6, 0.6]) add(g, wheels, paper("#2a376a"), x, 0.22, 0).scale.set(0.9, 0.9, 0.95);
    box(g, 0.05, 0.14, 0.7, 1.01, 0.42, 0, glow("#fff0b8", "#8f9bc4", 0.6, 2), false);
    return g;
  });
  const road = new CatmullRomCurve3([[-15.6, 11.4], [-6, 12.3], [4, 12.9], [13.8, 12.6], [16.6, 9], [17, 0], [16.8, -4], [17.2, 4], [15.8, 11.2], [6, 13.3], [-6, 13.2]].map(([x, z]) => new Vector3(x, 0, z)), true);

  // BTP: the cloud above, tied to the ground by its connector.
  const cloud = new Group();
  {
    world.add(cloud);
    cloud.position.set(8.4, 10.4, -9.2);
    const puff = new MeshStandardMaterial({ color: "#ffffff", emissive: new Color("#7fb4ff"), emissiveIntensity: 0, roughness: 1, flatShading: true });
    glows.push({ material: puff, delay: 0.8, max: 0.28, level: 0 });
    for (const [x, y, z, r] of [[0, 0, 0, 1.5], [1.6, -0.2, 0.2, 1.15], [-1.6, -0.25, 0.1, 1.1], [0.6, 0.7, -0.3, 1.1], [2.7, -0.5, 0, 0.7], [-2.6, -0.55, 0.2, 0.68]]) add(cloud, keep(new IcosahedronGeometry(r, 1)), puff, x, y, z);
    box(cloud, 1.3, 0.9, 1.1, 0, 1.3, 0.3, paper(PAPER.sky));
    roof(cloud, 1.6, 0.6, 1.3, 0, 2.2, 0.3, paper(PAPER.blue));
    box(cloud, 0.4, 0.4, 0.05, 0, 1.5, 0.87, glow("#ffcf6b", "#31406f", 0.85, 1.4), false);
  }
  const rope = new Line(keep(new BufferGeometry().setFromPoints([new Vector3(8.4, 9.6, -9.2), new Vector3(8.4, 0.2, -9.2)])), new LineDashedMaterial({ color: "#6cb6ff", dashSize: 0.32, gapSize: 0.24, transparent: true, opacity: 0.9 }));
  rope.computeLineDistances();
  world.add(rope);
  box(world, 1.1, 0.5, 1.1, 8.4, 0, -9.2, paper(PAPER.blue));
  const parcels = [0, 0.5].map(() => box(world, 0.42, 0.42, 0.42, 0, -5, 0, glow("#ffc83d", "#b98d3c", 0.9, 0.5)));

  // Trees and lamps.
  {
    const spots = [[-17, -8], [-15.6, -9.8], [-5.6, -12.6], [-3.4, -10], [5.2, -12.6], [16.8, -12.4], [17.3, -5], [9.6, -12.8], [-17.2, 2.4], [-16.9, 11.8], [-8.4, 11.6], [2.6, 11.4], [13.6, 7.2], [-8.2, 3.2], [9, 2.2], [-8, -3.6], [7.8, -3.4], [11.8, 5.6], [-17, -12.4], [13, -12.8]];
    const crown = new InstancedMesh(keep(new ConeGeometry(0.85, 2, 6).translate(0, 1.7, 0)), paper("#2fae7f"), spots.length);
    const trunk = new InstancedMesh(unit, paper(PAPER.wood), spots.length);
    const m = new Matrix4();
    spots.forEach(([x, z], i) => {
      const s = 0.72 + ((i * 37) % 10) / 22;
      crown.setMatrixAt(i, m.compose(new Vector3(x, 0, z), new Quaternion(), new Vector3(s, s, s)));
      trunk.setMatrixAt(i, m.compose(new Vector3(x, 0.4 * s, z), new Quaternion(), new Vector3(0.22, 0.9 * s, 0.22)));
    });
    crown.castShadow = trunk.castShadow = crown.receiveShadow = true;
    world.add(crown, trunk);
    const lamp = keep(new IcosahedronGeometry(0.22, 1));
    [[-7.6, 5.0], [6.9, 5.0], [-10.9, 9.8], [12.2, 6.4], [11.9, -2.6], [-12, 2.6], [-5.4, -8.2], [4.6, -8.2]].forEach(([x, z], i) => {
      box(world, 0.1, 1.7, 0.1, x, 0, z, paper("#9aa6cc"));
      add(world, lamp, glow("#ffdf8e", "#7c89b8", 0.3 + i * 0.1, 2.2), x, 1.85, z, false);
    });
  }

  // Pools of light on the ground under the lamps: a painted glow, cheaper than real lights.
  const spot = document.createElement("canvas");
  spot.width = spot.height = 64;
  const ink = spot.getContext("2d")!;
  const fade = ink.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, "rgba(255,214,130,.85)");
  fade.addColorStop(1, "rgba(255,214,130,0)");
  ink.fillStyle = fade;
  ink.fillRect(0, 0, 64, 64);
  const pool = new MeshBasicMaterial({ map: new CanvasTexture(spot), transparent: true, opacity: 0, depthWrite: false });
  const flat = keep(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2));
  for (const [x, z, s] of [[-7.6, 5, 5], [6.9, 5, 5], [-10.9, 9.8, 5], [12.2, 6.4, 5], [11.9, -2.6, 5], [-12, 2.6, 5], [-5.4, -8.2, 5], [4.6, -8.2, 5], [8.4, 12, 8], [-2.6, 10.6, 7], [-13, 10, 6]]) add(world, flat, pool, x, 0.12, z, false).scale.set(s, 1, s);
  const blueSpot = spot.cloneNode() as HTMLCanvasElement;
  const ink2 = blueSpot.getContext("2d")!;
  const fade2 = ink2.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade2.addColorStop(0, "rgba(40,140,255,.9)");
  fade2.addColorStop(1, "rgba(40,140,255,0)");
  ink2.fillStyle = fade2;
  ink2.fillRect(0, 0, 64, 64);
  const halo = new MeshBasicMaterial({ map: new CanvasTexture(blueSpot), transparent: true, opacity: 0, depthWrite: false });
  add(world, flat, halo, 0, 0.13, 1.4, false).scale.set(22, 1, 10);

  /* ── state ── */
  let on = false;
  let dark = true;
  let since = 0; // seconds since the switch was pressed
  let pressed = 1; // 0 → 1, letters pop back up after a press
  let ride = 0.06; // how far the train has come
  let speed = 0;
  let clock = 0;
  let running = false;
  let frame = 0;
  let last = 0;
  let width = 1;
  let height = 1;
  const mouse = new Vector2();
  const look = new Vector2();
  let report: ((id: string, x: number, y: number) => void) | null = null;

  const follow = (g: Group, curve: CatmullRomCurve3, t: number, y = 0.12) => {
    const u = ((t % 1) + 1) % 1;
    const p = curve.getPointAt(u);
    const d = curve.getTangentAt(u);
    g.position.set(p.x, y, p.z);
    g.rotation.y = Math.atan2(-d.z, d.x);
  };

  function paint() {
    const day = !dark;
    groundTop.color.set(day ? "#bfd3f8" : "#26357a");
    groundSide.color.set(day ? "#9fb6e6" : "#1b2658");
    lawn.color.set(day ? "#a9c4f6" : "#30429a");
    ambient.color.set(day ? "#ffffff" : "#b7c1ff");
    ambient.intensity = day ? 0.75 : 0.85;
    hemi.color.set(day ? "#ffffff" : "#b3bfff");
    hemi.groundColor.set(day ? "#c7d6f5" : "#141c45");
    hemi.intensity = day ? 0.9 : 0.9;
    sun.color.set(day ? "#fff3dc" : "#d6dcff");
    sun.intensity = day ? 2.3 : 1.75;
  }

  const point = new Vector3();
  function draw(dt: number) {
    clock += dt;
    since += dt;
    pressed = Math.min(1, pressed + dt * 2.6);
    const dim = dark ? 1 : 0.45;
    for (const g of glows) {
      const target = on && since > g.delay * 0.9 ? g.max * dim : 0;
      g.level += (target - g.level) * Math.min(1, dt * (still ? 60 : 7));
      if (g.material instanceof MeshStandardMaterial) g.material.emissiveIntensity = g.level;
    }
    const lit = glows[0].level / (glows[0].max * dim || 1);
    pool.opacity += ((on && dark ? 0.62 : 0) - pool.opacity) * Math.min(1, dt * 3);
    halo.opacity += ((on && dark ? 0.75 : 0) - halo.opacity) * Math.min(1, dt * 3);

    letters.forEach((m, i) => {
      const t = Math.min(1, Math.max(0, pressed * 1.5 - i * 0.16));
      const dip = Math.sin(t * Math.PI) * 0.9 * (1 - t * 0.35);
      m.scale.y = 0.86 * (1 - dip * 0.3);
      m.position.y = 0.1 + (on ? Math.sin(clock * 1.4 + i * 0.7) * 0.05 + 0.05 : 0);
    });

    speed += ((on ? 1 : 0) - speed) * Math.min(1, dt * 1.4);
    ride += (dt * speed * 3.1) / LENGTH;
    train.forEach((g, i) => follow(g, track, ride - (i * 1.98) / LENGTH, 0.02));
    vans.forEach((g, i) => follow(g, road, clock * 0.012 * (0.35 + speed) + i * 0.46, 0.05));
    smoke.forEach((m, i) => {
      const age = (clock * 0.7 + i / smoke.length) % 1;
      if (age < dt * 0.75 || m.position.y < 0) m.position.copy(train[0].position).setY(2.1);
      m.position.y += dt * 1.5;
      m.scale.setScalar(0.5 + age * 1.5);
      (m.material as MeshBasicMaterial).opacity = speed * (1 - age) * (dark ? 0.4 : 0.75);
    });

    hands[0].rotation.z = -clock * (0.25 + speed);
    hands[1].rotation.z = -clock * (0.25 + speed) * 0.083 - 1;
    robot.rotation.y = 0.55 + Math.sin(clock * 0.7) * 0.28 + look.x * 0.35;
    const blink = clock % 3.4 < 0.12 ? 0.1 : 1;
    eyes.forEach((e) => (e.scale.y = 0.44 * blink));
    bubbles.forEach((b, i) => {
      const t = (clock * 0.45 + i / 4) % 1;
      b.position.set(Math.sin(clock + i * 2) * 0.35, 2.7 + t * 1.4 * (0.25 + speed * 0.75), Math.cos(clock * 1.3 + i) * 0.35);
      b.scale.setScalar(0.35 + speed * (1 - t) * 0.9);
    });
    lines.forEach((l, i) => (l.scale.x = Math.max(0.02, (l.userData.width as number) * (on ? Math.min(1, Math.max(0, ((clock * 0.55 + 4 - i * 0.22) % 2.6) * 2.2 - i * 0.35)) : 1))));
    cloud.position.y = 10.4 + Math.sin(clock * 0.8) * 0.28;
    rope.visible = lit > 0.3;
    parcels.forEach((p, i) => {
      const t = (clock * 0.22 + i * 0.5) % 1;
      const up = i === 0 ? t : 1 - t;
      p.position.set(8.4, lit > 0.3 ? 0.9 + up * 8.2 : -5, -9.2);
      p.rotation.y = clock;
    });

    look.lerp(mouse, Math.min(1, dt * 3));
    world.rotation.y = look.x * 0.07;
    world.rotation.x = -look.y * 0.025;
    renderer.render(scene, camera);

    if (report)
      for (const p of PLACES) {
        point.set(...p.at).applyMatrix4(world.matrixWorld).project(camera);
        report(p.id, (point.x * 0.5 + 0.5) * width, (-point.y * 0.5 + 0.5) * height);
      }
  }

  function loop(now: number) {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    draw(dt);
  }

  const ray = new Raycaster();
  paint();

  return {
    power(value) {
      if (value !== on) pressed = still ? 1 : 0;
      on = value;
      since = 0;
      if (still) for (let i = 0; i < 90; i++) draw(0.05);
    },
    theme(value) {
      dark = value;
      paint();
      if (!running) draw(0.016);
    },
    resize(w, h, focus) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
      renderer.setSize(w, h, false);
      // The town needs 47 units across and 33 up. `focus` is where its middle sits, 0 left to 1 right.
      const room = focus > 0.5 ? (1 - focus) * 2 : 1;
      const scale = Math.max(47 / (w * room), 34 / h);
      const [hw, hh] = [(w * scale) / 2, (h * scale) / 2];
      const shift = (focus - 0.5) * 2 * hw;
      Object.assign(camera, { left: -hw - shift, right: hw - shift, top: hh, bottom: -hh });
      camera.position.set(40, 36, 46);
      camera.lookAt(0, 2.2, 0);
      camera.updateProjectionMatrix();
      if (!running) draw(0.016);
    },
    pointer(x, y) {
      mouse.set((x / width) * 2 - 1, (y / height) * 2 - 1);
      ray.setFromCamera(new Vector2(mouse.x, -mouse.y), camera);
      for (const hit of ray.intersectObject(world, true)) {
        let o: Object3D | null = hit.object;
        while (o && !o.userData.id) o = o.parent;
        if (o) return o.userData.id as string;
        if (hit.object.castShadow) return null;
      }
      return null;
    },
    labels(update) {
      report = update;
    },
    run(value) {
      if (value === running) return;
      running = value;
      if (value && !still) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else {
        running = false;
        cancelAnimationFrame(frame);
        if (value) draw(0.016);
      }
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      glows.forEach((g) => g.material.dispose());
      renderer.dispose();
    },
  };
}
