/**
 * Lab 01 as a machine: a ball (the request) rolls down seven steps, one per
 * landscape piece. A working piece holds its gate up; a broken one drops it.
 * The firewall splits the track into SAP BTP (left) and the company network
 * (right); the tube through it is the Cloud Connector's tunnel.
 *
 * Runs at build time only. The page ships the finished SVG and a few numbers.
 * Drawn with the anatomy kit (lib/anatomy, MIT, github.com/wheresryan22/anatomy).
 */
import * as k from "../../../lib/anatomy/iso-kit.mjs";
import * as G from "../../../lib/anatomy/lathe.mjs";

export const WIDTH = 900;
export const HEIGHT = 410;
export const COUNT = 7;

const PITCH = 44;
const GAP = 46;
const FALL = 5;
const BALL_R = 6;
const LIFT = 15;
const START_TOP = 55;
/** Pieces 1-5 live on SAP BTP; the last two are in the company network. */
const ON_BTP = 5;

const x0 = (i) => i * PITCH + (i >= ON_BTP ? GAP : 0);
const topOf = (i) => START_TOP - FALL * (i + 1);
const gateX = (i) => x0(i) + PITCH - 4;
const END = x0(COUNT - 1) + PITCH;
const TRAY_TOP = 14;

const BASE_A = { x: -74, y: -34, w: 302, d: 72, r: 6 };
const BASE_B = { x: 258, y: -34, w: 162, d: 72, r: 6 };
const BASE_H = 10;
const FOOT_H = 5;

const P = k.fitProjection(
  [...k.boxCorners(BASE_A, -15, 0), ...k.boxCorners(BASE_B, -15, 0), [-78, 0, START_TOP + 12], [gateX(0), 0, topOf(0) + LIFT + 44]],
  WIDTH,
  HEIGHT,
  { pad: 12, azimuth: 61 },
);

const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const at = (p) => k.iso(p, P);
const depth = (a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P);
/** A closed outline on the front (+y) face. */
const frontRect = (x, w, z, h, y) => {
  const pts = [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]].map(at);
  return `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z`;
};
const frontText = (x, z, y, text, size, tone = "mid") => k.faceTextSvg(k.sideMatrix([x, y], z, P, "left"), text, { size, tone });

function base(plan, label) {
  const out = [`<path class="iso-halo" d="${k.haloOf(plan, -BASE_H - FOOT_H, BASE_H, P)}"/>`];
  for (const [x, y] of k.corners(plan, 14).sort(depth)) {
    out.push(S(k.cylinder(x, y, 6.4, -BASE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5, -BASE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  const seam = L(k.sideSeam(plan, -1.9, P), { tone: "faint" });
  out.push(S(k.slabOf(plan, -BASE_H, BASE_H, P, 8, 1.2), { tone: "mid", inner: seam }));
  out.push(L(k.planOutline(k.insetPlan(plan, 4), 0, P), { tone: "faint" }));
  const screws = k.corners(plan, 8);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 1.8, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
  // ruler along the front edge: one major tick per 20 units of travel
  const strip = { x: plan.x + 16, y: plan.y + plan.d - 13, w: plan.w - 32, d: 5.4, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.4, 0.6, [1.6, 3.2], P);
  out.push(L(t.minor, { tone: "faint" }), L(t.major, { tone: "lo" }));
  out.push(frontText(plan.x + 14, -7.4, plan.y + plan.d, label, 4.6, "mid"));
  return out.join("");
}

/** One step of the track: a cabinet with a door, its floor and the back rail. */
function step(x, w, top, { back = true } = {}) {
  const plan = { x, y: -15, w, d: 30, r: 0.6 };
  const out = [S(k.slabOf(plan, 0, top, P, 3, 0.5), { tone: "mid" })];
  out.push(L(k.lineOnTop([x, -5], [x + w, -5], top, P) + k.lineOnTop([x, 5], [x + w, 5], top, P), { tone: "faint" }));
  if (back) out.push(S(k.slabOf({ x, y: -15, w, d: 4, r: 0.6 }, top, 5, P, 2, 0.4), { tone: "mid" }));
  return out.join("");
}

function door(i) {
  const x = x0(i), h = topOf(i), y = 15, m = 4;
  const w = PITCH - m * 2;
  const F = G.frameAlong([x + w + m - 6, y, h - 11], [0, 1, 0]);
  const out = [L(frontRect(x + m, w, 3, h - 7, y), { tone: "lo" })];
  out.push(D([[x + m + 2.4, y, 5.4], [x + m + w - 2.4, y, 5.4]].map(at), { size: 0.5 }));
  out.push(frontText(x + m + 4, h - 13, y, `0${i + 1}`, 9, "hi"));
  // lamp: a bezel and a lens on the door
  out.push(S(G.disc(0, 1.4, 3.9, F, P), { tone: "mid" }));
  out.push(`<path class="track-lamp" data-lamp="${i}" d="${G.circleOf(F, 1.4, 2.6, P)}"/>`);
  // vent slots on the taller cabinets
  for (let z = 7; z < h - 22; z += 4) out.push(L(frontRect(x + m + 5, w - 10, z, 1.2, y), { tone: "faint" }));
  return out.join("");
}

function gateBack(i) {
  const x = gateX(i), z = topOf(i);
  return [
    S(k.slabOf({ x: x - 2.4, y: -15.4, w: 4.8, d: 5, r: 0.8 }, z, 34, P, 3, 0.4), { tone: "mid" }),
    L(k.sideSeam({ x: x - 2.4, y: -15.4, w: 4.8, d: 5, r: 0.8 }, z + 5, P, 3), { tone: "faint" }),
  ].join("");
}

/** Slotted arm hung from the back post, with the blade, its rod and knob. Painted after the ball. */
function gateFront(i) {
  const x = gateX(i), z = topOf(i);
  const bar = (from, w) => S(k.slabOf({ x: x + from, y: -16.4, w, d: 25.6, r: 0.8 }, z + 34, 3.6, P, 3, 0.4), { tone: "mid" });
  const blade = { x: x - 0.8, y: -9.6, w: 1.6, d: 19.2, r: 0.4 };
  const moving = [
    S(k.slabOf(blade, z, 15, P, 2), { tone: "hi", className: "track-blade" }),
    S(k.slabOf({ x: x - 1.6, y: -3, w: 3.2, d: 6, r: 0.8 }, z + 13, 4, P, 3), { tone: "mid" }),
    S(k.cylinder(x, 0, 1.1, z + 17, 22, P, 16), { tone: "mid", crease: "none" }),
    S(k.cylinder(x, 0, 4.2, z + 39, 4.4, P, 28, 0.5), { tone: "hi" }),
    L(k.knurl(x, 0, 4.2, z + 39, z + 43.4, 26, P), { tone: "lo" }),
    L(k.ring(x, 0, 2.2, z + 43.4, P, 20), { tone: "lo" }),
  ].join("");
  return [
    bar(-4, 2.6),
    `<g data-blade="${i}" transform="${k.translateAlong(P, [0, 0, LIFT])}">${moving}</g>`,
    bar(1.4, 2.6),
    D([[x + 2.7, -14, z + 37.6], [x + 2.7, 6.8, z + 37.6]].map(at), { size: 0.5 }),
  ].join("");
}

const lip = (x, w, top) => S(k.slabOf({ x, y: 11, w, d: 4, r: 0.6 }, top, 3, P, 2, 0.4), { tone: "mid" });

/* The tunnel: a tube through a brick firewall. */
const TUBE_X = [x0(4) + PITCH, x0(5)];
const TUBE_Z = topOf(5) + 10;
const TUBE = G.frameAlong([0, 0, TUBE_Z], [1, 0, 0]);
const WALL = { x: 241, y: -27, w: 5, d: 54, r: 0.4 };
const WALL_H = 58;

function tube(from, to, flangeAt) {
  const out = [S(G.disc(from, to, 12.4, TUBE, P), { tone: "mid" })];
  for (let x = from + 3.5; x < to - 2; x += 3.5) out.push(L(G.arcOf(TUBE, x, 12.4, P), { tone: "faint" }));
  const flange = S(G.disc(flangeAt, flangeAt + 3, 15, TUBE, P), { tone: "mid" });
  return flangeAt <= from ? flange + out.join("") : out.join("") + flange;
}

function wall() {
  const out = [S(k.slabOf({ x: 236, y: -32, w: 15, d: 64, r: 2 }, -BASE_H - FOOT_H, 5, P, 4, 0.6), { tone: "mid" })];
  const foot = -BASE_H;
  const h = WALL_H - foot;
  const inner = [];
  const courses = 9;
  for (let c = 1; c < courses; c++) inner.push(L(k.sideSeam(WALL, foot + (h / courses) * c, P, 3), { tone: "faint" }));
  const X = WALL.x + WALL.w;
  for (let c = 0; c < courses; c++) {
    const z = foot + (h / courses) * c;
    for (let y = WALL.y + (c % 2 ? 9 : 18); y < WALL.y + WALL.d - 2; y += 18) inner.push(L(k.segment([X, y, z], [X, y, z + h / courses], P), { tone: "faint" }));
  }
  out.push(S(k.slabOf(WALL, foot, h, P, 3), { tone: "mid", inner: inner.join("") }));
  out.push(S(k.slabOf({ x: WALL.x - 1.4, y: WALL.y - 1.4, w: WALL.w + 2.8, d: WALL.d + 2.8, r: 1 }, WALL_H, 3, P, 3, 0.4), { tone: "mid" }));
  return out.join("");
}

function tubeMouth() {
  const x = TUBE_X[1];
  return [
    `<path class="track-void" d="${G.circleOf(TUBE, x, 10, P)}"/>`,
    L(G.circleOf(TUBE, x, 10, P), { tone: "mid" }),
    D(G.dotsOf(TUBE, x, 12.6, 8, P, { all: true, phase: Math.PI / 8 }), { size: 0.55 }),
  ].join("");
}

function launcher() {
  const F = G.frameAlong([0, 0, START_TOP + 6.4], [1, 0, 0]);
  const block = (x) => S(k.slabOf({ x, y: -9, w: 6, d: 18, r: 1 }, START_TOP, 5, P, 3, 0.4), { tone: "mid" });
  return [
    S(G.disc(-78, -74, 4.6, F, P), { tone: "hi" }),
    S(G.disc(-74, -62, 1.5, F, P), { tone: "mid", crease: "none" }),
    block(-56),
    S(G.disc(-62, -34, 6, F, P), { tone: "mid" }),
    ...[-58, -54, -42, -38].map((s) => L(G.arcOf(F, s, 6, P), { tone: "lo" })),
    block(-44).replace(/<g /, '<g data-front="" '),
    S(G.disc(-34, -31, 4.4, F, P), { tone: "hi" }),
  ].join("");
}

/** Prints the sales orders when the request gets through. */
const PRINTER = { x: END + 10, y: -33, w: 34, d: 16, r: 2 };
const PRINTER_H = 38;
const SLIP_H = 26;
function printer() {
  const back = { ...PRINTER, d: 7 };
  const front = { ...PRINTER, y: PRINTER.y + 8.6, d: 7.4 };
  const y = PRINTER.y + 7.8;
  const slip = { x: PRINTER.x + 5, y: y - 0.3, w: 24, d: 0.6, r: 0.2 };
  const z = PRINTER_H - SLIP_H - 0.5;
  const rows = [5, 9, 13, 17].map((dz, r) =>
    L(k.segment([slip.x + 3, y + 0.3, z + SLIP_H - dz], [slip.x + [14, 19, 17, 20][r], y + 0.3, z + SLIP_H - dz], P), { tone: r ? "mid" : "hi", free: true })
  );
  return [
    S(k.slabOf(back, 0, PRINTER_H, P, 4, 0.6), { tone: "mid" }),
    `<g data-slip="">${S(k.slabOf(slip, z, SLIP_H, P, 2), { tone: "hi", className: "track-slip" })}${rows.join("")}</g>`,
    S(k.slabOf(front, 0, PRINTER_H, P, 4, 0.6), { tone: "mid" }),
    L(frontRect(front.x + 4, front.w - 8, 24, 8, front.y + front.d), { tone: "lo" }),
  ].join("");
}

const TRAY = { x: END, y: -15, w: 50, d: 30, r: 0.6 };
const trayBack = () =>
  [
    step(TRAY.x, TRAY.w, TRAY_TOP),
    S(k.slabOf({ x: TRAY.x + TRAY.w - 4, y: -11, w: 4, d: 22, r: 0.6 }, TRAY_TOP, 8, P, 2, 0.4), { tone: "mid" }),
  ].join("");

const range = Array.from({ length: COUNT }, (_, i) => i);
const btp = range.slice(0, ON_BTP);
const company = range.slice(ON_BTP);

const ball = [
  `<path class="track-ball" d="${G.sphereOf([0, 0, BALL_R], BALL_R, P).outline}"/>`,
  `<ellipse class="track-shine" cx="${(at([0, 0, BALL_R])[0] - 3.4).toFixed(1)}" cy="${(at([0, 0, BALL_R])[1] - 4).toFixed(1)}" rx="2.6" ry="1.7"/>`,
].join("");

/** Swept silhouette of the tunnel mouth: the only place a ball leaving it can be seen. */
const mouthClip = (() => {
  const ringAt = (x) => Array.from({ length: 40 }, (_, n) => {
    const a = (n / 40) * Math.PI * 2;
    return at([x, Math.cos(a) * 10, TUBE_Z + Math.sin(a) * 10]);
  });
  const hull = G.hullOf([...ringAt(TUBE_X[1]), ...ringAt(TUBE_X[1] + 16)]);
  return `M${hull.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z`;
})();

const hit = (i) => {
  const x = gateX(i), z = topOf(i);
  const pts = G.hullOf([...k.boxCorners({ x: x - 5, y: -17, w: 10, d: 28 }, z, z + 60), ...k.boxCorners({ x: x0(i), y: 14, w: PITCH, d: 1 }, 0, z)].map(at));
  return `<path class="track-hit" data-gate="${i}" d="M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z"/>`;
};

const body = [
  `<defs><clipPath id="track-mouth"><path d="${mouthClip}"/></clipPath></defs>`,
  base(BASE_A, "SAP BTP"),
  base(BASE_B, "COMPANY NETWORK"),
  // SAP BTP side
  step(-68, 68, START_TOP),
  L(frontRect(-64, 60, 3, START_TOP - 7, 15), { tone: "lo" }),
  frontText(-60, START_TOP - 13, 15, "USER", 9, "hi"),
  ...[0, 1, 2].flatMap((c) => [0, 1].map((r) => L(frontRect(-60 + c * 18, 15, 8 + r * 14, 11, 15), { tone: r === 1 && c === 0 ? "mid" : "faint" }))),
  ...btp.map((i) => step(x0(i), PITCH, topOf(i)) + door(i)),
  launcher(),
  ...btp.map(gateBack),
  `<g data-ball="0">${ball}</g>`,
  lip(-28, 28, START_TOP),
  ...btp.map((i) => lip(x0(i), PITCH, topOf(i)) + gateFront(i)),
  tube(TUBE_X[0], WALL.x, TUBE_X[0]),
  wall(),
  // company network side
  printer(),
  tube(WALL.x + WALL.w, TUBE_X[1] - 3, TUBE_X[1] - 3),
  tubeMouth(),
  ...company.map((i) => step(x0(i), PITCH, topOf(i)) + door(i)),
  trayBack(),
  frontText(TRAY.x + 5, 4.6, 15, "ORDERS", 6, "hi"),
  ...company.map(gateBack),
  `<g clip-path="url(#track-mouth)" data-mouth=""><g data-ball="1">${ball}</g></g>`,
  `<g data-ball="2">${ball}</g>`,
  ...company.map((i) => lip(x0(i), PITCH, topOf(i)) + gateFront(i)),
  lip(TRAY.x, TRAY.w, TRAY_TOP),
  ...range.map(hit),
].join("");

/** Everything the page needs to move the parts: no geometry code is shipped. */
export const TRACK = {
  width: WIDTH,
  height: HEIGHT,
  body,
  ux: k.axisVector(P, [1, 0, 0]),
  uz: k.axisVector(P, [0, 0, 1]),
  lift: LIFT,
  slip: SLIP_H - 3,
  radius: BALL_R,
  start: -24,
  end: TRAY.x + TRAY.w - 4 - BALL_R,
  gates: range.map(gateX),
  /** [x where a level begins, its height] */
  levels: [[-100, START_TOP], ...btp.map((i) => [x0(i), topOf(i)]), [TUBE_X[0] + 3, topOf(5)], [x0(6), topOf(6)], [END, TRAY_TOP]],
  tunnel: TUBE_X,
};
