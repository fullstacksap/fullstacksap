/**
 * Lab 02 as a machine: a parcel line. One long crate (the mall's file) rides
 * the belt; at the splitter it reaches a faster belt, so it comes apart into
 * three orders. Every station does one job to the parcel, and the signal tower
 * shows what the monitoring would say.
 *
 * Runs at build time only. The page ships the finished SVG and a few numbers.
 * Drawn with the anatomy kit (lib/anatomy, MIT, github.com/wheresryan22/anatomy).
 */
import * as k from "../../../lib/anatomy/iso-kit.mjs";
import * as G from "../../../lib/anatomy/lathe.mjs";

const WIDTH = 900;
const HEIGHT = 420;
const COUNT = 7;

const TOP = 26; // belt surface
const LIFT = 15;
const BEAM = TOP + 32;
const PARCEL = { l: 14, w: 15, h: 11 };
/** Six stations belong to the iFlow, the last one is the booking service. */
const GATES = [24, 70, 116, 162, 208, 254, 326];
const SPLIT = 2;

const PLATE_MALL = { x: -84, y: -26, w: 78, d: 58, r: 6 };
const PLATE_FLOW = { x: 2, y: -48, w: 300, d: 80, r: 6 };
const PLATE_CREW = { x: 310, y: -26, w: 138, d: 58, r: 6 };
const PLATE_H = 10;
const FOOT_H = 5;
const TOWER = { x: 171, y: -38 };

const P = k.fitProjection(
  [
    ...k.boxCorners(PLATE_MALL, -15, 0),
    ...k.boxCorners(PLATE_FLOW, -15, 0),
    ...k.boxCorners(PLATE_CREW, -15, 0),
    [GATES[0], 0, BEAM + 22],
    [TOWER.x, TOWER.y, 122],
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, azimuth: 61 },
);

const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const at = (p) => k.iso(p, P);
const pathOf = (pts) => `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z`;
const front = (x, w, z, h, y) => pathOf([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]].map(at));
const text = (x, z, y, s, size, tone = "mid") => k.faceTextSvg(k.sideMatrix([x, y], z, P, "left"), s, { size, tone });
const box = (x, y, w, d, z, h, style = {}, r = 0.6) => S(k.slabOf({ x, y, w, d, r }, z, h, P, 3, 0.4), { tone: "mid", ...style });

function plate(plan, label) {
  const out = [`<path class="iso-halo" d="${k.haloOf(plan, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  const byDepth = (a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P);
  for (const [x, y] of k.corners(plan, 12).sort(byDepth)) out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H, FOOT_H, P, 24), { tone: "lo" }));
  out.push(S(k.slabOf(plan, -PLATE_H, PLATE_H, P, 8, 1.2), { tone: "mid", inner: L(k.sideSeam(plan, -1.9, P), { tone: "faint" }) }));
  out.push(L(k.planOutline(k.insetPlan(plan, 4), 0, P), { tone: "faint" }));
  const screws = k.corners(plan, 8);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 1.8, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(text(plan.x + 13, -7.4, plan.y + plan.d, label, 4.6));
  return out.join("");
}

/** A length of conveyor: legs, side frame, belt with slats, end rollers. */
function belt(from, to, pitch) {
  const out = [];
  for (let x = from + 5; x < to - 4; x += 23) out.push(box(x, -11, 3, 3, 0, 12, { tone: "lo" }), box(x, 9.4, 3, 3, 0, 12, { tone: "lo" }));
  out.push(box(from, -13, to - from, 26, 11, 11));
  const roller = (x) => S(G.disc(-11, 11, 3.2, G.frameAlong([x, 0, TOP - 3.4], [0, 1, 0]), P), { tone: "lo" });
  out.push(roller(from + 1));
  out.push(box(from + 1, -11, to - from - 2, 22, 22, TOP - 22));
  let slats = "";
  for (let x = from + pitch; x < to - 1; x += pitch) slats += k.lineOnTop([x, -11], [x, 11], TOP, P);
  out.push(L(slats, { tone: "faint" }));
  out.push(roller(to - 0.4));
  // bolts along the side frame
  const bolts = [];
  for (let x = from + 6; x < to - 2; x += 12) bolts.push(at([x, 13, 13.4]));
  out.push(D(bolts, { size: 0.45 }));
  return out.join("");
}

/** Number plate and lamp, bolted to the front post of each station. */
function badge(i) {
  const x = GATES[i] - 14;
  const F = G.frameAlong([x + 22.6, 21.2, 12.4], [0, 1, 0]);
  return [
    box(x, 19.8, 28, 1.4, 4, 16.5, {}, 0.8),
    text(x + 3, 9, 21.2, `0${i + 1}`, 9, "hi"),
    S(G.disc(0, 1.2, 3.8, F, P), { tone: "mid" }),
    `<path class="track-lamp" data-lamp="${i}" d="${G.circleOf(F, 1.2, 2.5, P)}"/>`,
  ].join("");
}

const postBack = (i) => box(GATES[i] - 2.4, -18, 4.8, 4.4, 0, BEAM) + L(k.sideSeam({ x: GATES[i] - 2.4, y: -18, w: 4.8, d: 4.4, r: 0.6 }, 40, P, 3), { tone: "faint" });

/** The tool on top of each portal: what this station does to the parcel. */
const TOOLS = [
  // 01 sender channel: drum of a roller shutter
  (x) => {
    const F = G.frameAlong([x, 0, BEAM + 8.6], [0, 1, 0]);
    return S(G.disc(-13, 13, 5, F, P), { tone: "hi" }) + [-9, -4.5, 0, 4.5, 9].map((s) => L(G.arcOf(F, s, 5, P), { tone: "lo" })).join("");
  },
  // 02 mapping: a press with two guide rods and a stamp
  (x) => [
    box(x - 7, -8, 14, 16, BEAM - 9, 3.4, { tone: "hi" }),
    ...[-5, 5].map((y) => S(k.cylinder(x, y, 1.2, BEAM - 5.6, 14, P, 14), { tone: "mid", crease: "none" })),
    box(x - 7, -9, 14, 18, BEAM + 7, 9, {}, 1.4),
    L(front(x - 4.6, 9.2, BEAM + 9.6, 4, 9), { tone: "lo" }),
  ].join(""),
  // 03 splitter: a saw wheel over the joint between two belts
  (x) => {
    const F = G.frameAlong([x, 0, BEAM - 1], [1, 0, 0]);
    return [
      S(G.disc(-1, 1, 10.5, F, P), { tone: "hi" }),
      L(G.circleOf(F, 1, 7.6, P), { tone: "lo" }),
      L(G.spokesOf(F, 1, 7.8, 10.2, 22, P), { tone: "lo" }),
      S(G.disc(1, 4.5, 3, F, P), { tone: "mid" }),
      box(x - 5, -4, 10, 8, BEAM + 9, 6),
    ].join("");
  },
  // 04 order number: a label printer with its roll
  (x) => {
    const F = G.frameAlong([x - 1, 0, BEAM + 14], [0, 1, 0]);
    return [
      box(x - 8, -8, 16, 16, BEAM + 3.6, 8, {}, 1.4),
      S(G.disc(-5, 5, 6.4, F, P), { tone: "hi" }),
      L(G.circleOf(F, 5, 2.2, P) + G.circleOf(F, 5, 4.3, P), { tone: "lo" }),
      L(front(x - 5, 10, BEAM + 5.6, 1.6, 8), { tone: "hi" }),
    ].join("");
  },
  // 05 JSON: a tape reel that wraps the parcel
  (x) => {
    const F = G.frameAlong([x, 0, BEAM + 12], [1, 0, 0]);
    return [
      box(x - 5, -7, 10, 14, BEAM + 3.6, 3),
      S(G.disc(-3, 3, 8, F, P), { tone: "hi" }),
      L(G.circleOf(F, 3, 5.4, P) + G.circleOf(F, 3, 2, P), { tone: "lo" }),
      L(G.spokesOf(F, 3, 2, 5.4, 6, P), { tone: "lo" }),
    ].join("");
  },
  // 06 login: a keypad
  (x) => {
    const keys = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) keys.push(at([x - 3.6 + c * 3.6, 7, BEAM + 7.4 + r * 3.4]));
    return box(x - 7, -7, 14, 14, BEAM + 3.6, 15, {}, 1.2) + L(front(x - 5.4, 10.8, BEAM + 5.4, 11.4, 7), { tone: "lo" }) + D(keys, { size: 1 });
  },
  // 07 booking service: a server with three drives
  (x) => box(x - 8, -9, 16, 18, BEAM + 3.6, 19, {}, 1.2) + [0, 1, 2].map((r) => L(front(x - 6, 12, BEAM + 6 + r * 5.4, 3.6, 9), { tone: r === 2 ? "hi" : "lo" }) + D([at([x + 3.8, 9, BEAM + 7.8 + r * 5.4])], { size: 0.8 })).join(""),
];

const HAS_BLADE = [0, 5, 6];
function portal(i) {
  const x = GATES[i];
  const blade = HAS_BLADE.includes(i)
    ? `<g data-blade="${i}" transform="${k.translateAlong(P, [0, 0, LIFT])}">${S(k.slabOf({ x: x - 0.8, y: -10.6, w: 1.6, d: 21.2, r: 0.4 }, TOP + 0.6, 15, P, 2), { tone: "hi", className: "track-blade" })}${L([4, 7.6, 11.2].map((z) => front(x + 0.8, 0, TOP + z, 0, 10.6)).join(""), { tone: "lo" })}</g>`
    : "";
  return [
    blade,
    box(x - 2.4, -18, 4.8, 36, BEAM, 3.6),
    box(x - 2.4, 15.4, 4.8, 4.4, 0, BEAM + 3.6),
    `<g data-tool="${i}">${TOOLS[i](x)}</g>`,
  ].join("");
}

/** Monitoring as a signal tower: parked, retry, completed, top to bottom. */
function tower() {
  const { x, y } = TOWER;
  const out = [box(x - 17, y - 7, 34, 14, 0, 52, {}, 1.4), text(x - 13, 42, y + 7, "MONITOR", 5.8, "hi")];
  out.push(S(k.cylinder(x, y, 1.8, 52, 26, P, 18), { tone: "mid", crease: "none" }));
  ["completed", "retry", "parked"].forEach((name, i) => {
    const z = 78 + i * 11.5;
    out.push(S(k.cylinder(x, y, 7.4, z, 1.6, P, 32), { tone: "mid" }));
    out.push(S(k.cylinder(x, y, 6.6, z + 1.6, 9.4, P, 32), { tone: "mid", crease: "none", className: `line-signal line-signal-${name}` }));
  });
  out.push(S(k.cylinder(x, y, 7.4, 112.5, 2.4, P, 32, 0.6), { tone: "mid" }));
  return out.join("");
}

const BAY = { x: 278, y: -45, w: 20, d: 24 };
const bay = () => box(BAY.x, BAY.y, BAY.w, BAY.d, 0, 14) + L(k.planOutline({ x: BAY.x + 2, y: BAY.y + 2, w: BAY.w - 4, d: BAY.d - 4, r: 1 }, 14, P), { tone: "lo", dashed: true });

/** The mall's shelf where the file is picked up. */
const mall = () => [
  box(-78, -23, 30, 7, 0, 44),
  ...[0, 1, 2].map((r) => L(front(-75, 24, 6 + r * 12, 9, -16), { tone: r === 1 ? "mid" : "faint" })),
].join("");

/** One order, drawn at the origin with its front face at x = 0. */
function parcel(j) {
  const { l, w, h } = PARCEL;
  const plan = { x: -l, y: -w / 2, w: l, d: w, r: 0.6 };
  const solid = (className) => S(k.slabOf(plan, 0, h, P, 3, 0.4), { tone: "hi", className });
  const outline = k.slabOf(plan, 0, h, P, 3).outline;
  const y = w / 2;
  return [
    `<g data-look="raw">${solid("line-raw")}${L([3.6, 7.2].map((z) => k.segment([-l, y, z], [0, y, z], P) + k.segment([0, y, z], [0, -y, z], P)).join(""), { tone: "lo" })}</g>`,
    `<g data-look="ours">${solid("line-ours")}</g>`,
    `<g data-look="hollow"><path class="line-hollow" d="${outline}"/></g>`,
    `<g data-look="label"><path class="line-label" d="${front(-l + 2.4, 9.2, 2.6, 5.8, y)}"/>${text(-l + 3.2, 4.2, y, `700${j + 1}`, 3.3, "hi")}</g>`,
    `<g data-look="tape"><path class="line-tape" d="${k.onTop([[-l / 2 - 1.1, -y], [-l / 2 + 1.1, -y], [-l / 2 + 1.1, y], [-l / 2 - 1.1, y]], h, P, true)}"/></g>`,
  ].join("");
}
const parcels = (layer) => [2, 1, 0].map((j) => `<g data-parcel="${j}" data-layer="${layer}">${parcel(j)}</g>`).join("");

const hit = (i) => {
  const x = GATES[i];
  const pts = G.hullOf([...k.boxCorners({ x: x - 8, y: -18, w: 16, d: 38 }, TOP + 10, BEAM + 22), ...k.boxCorners({ x: x - 14, y: 20, w: 28, d: 1 }, 2, 22)].map(at));
  return `<path class="track-hit" data-gate="${i}" d="${pathOf(pts)}"/>`;
};

const range = Array.from({ length: COUNT }, (_, i) => i);
const END = 444;

const body = [
  plate(PLATE_MALL, "MALL"),
  plate(PLATE_FLOW, "IFLOW"),
  plate(PLATE_CREW, "HOMECREW"),
  mall(),
  tower(),
  bay(),
  belt(-80, -7, 6),
  belt(-5, GATES[SPLIT], 6),
  belt(GATES[SPLIT] + 2, 303, 3.4),
  belt(309, END, 6),
  box(END - 3, -11, 3, 22, TOP, 7),
  parcels("parked"),
  ...range.map(postBack),
  parcels("belt"),
  ...range.map((i) => portal(i) + badge(i)),
  text(376, 13.4, 13, "BOOKINGS", 6, "hi"),
  ...range.map(hit),
].join("");

/** Everything the page needs to move the parts: no geometry code is shipped. */
export const LINE = {
  width: WIDTH,
  height: HEIGHT,
  body,
  ux: k.axisVector(P, [1, 0, 0]),
  uy: k.axisVector(P, [0, 1, 0]),
  uz: k.axisVector(P, [0, 0, 1]),
  lift: LIFT,
  top: TOP,
  length: PARCEL.l,
  start: -16,
  gates: GATES,
  split: SPLIT,
  /** Where a refused order is parked: front face, centre line, height. */
  bay: [BAY.x + 17, BAY.y + BAY.d / 2, 14],
  end: END - 4,
};
