import type { Edition } from "@/lib/editions";
import type { Tone } from "@/lib/tones";

/** The systems on the landing page's map, what travels between them, and where they sit. */

export type NodeId = "s4" | "cpi" | "cap" | "fiori" | "ai" | "pipo" | "ecc" | "abap" | "keyuser" | "rap";
export type SystemNode = { id: NodeId; name: string; text: string; href: string; tone: Tone; icon?: string; /** The editions it exists in. Without it: all, also when none is chosen. */ only?: Edition[]; /** The editions it isn't in. */ not?: Edition[] };

export const NODES: SystemNode[] = [
  { id: "s4", name: "S/4HANA", text: "The ERP. Orders, stock and invoices live here.", href: "/guides/sap-basics", tone: "blue", icon: "/icon/s4hana.png" },
  { id: "cpi", name: "CPI", text: "Carries messages between SAP and everything else.", href: "/guides/integration-suite", tone: "cyan", icon: "/icon/cpi.png" },
  { id: "cap", name: "CAP", text: "Your own app on BTP, next to the ERP instead of inside it.", href: "/guides/cap", tone: "teal", icon: "/icon/cap.png" },
  { id: "fiori", name: "Fiori", text: "The screens people work in.", href: "/guides/fiori", tone: "rose", icon: "/icon/fiori.png" },
  { id: "ai", name: "Business AI", text: "Joule, and AI services your own apps can call.", href: "/guides/business-ai", tone: "amber" },
  { id: "pipo", name: "PI/PO", text: "The integration server from before CPI. Many companies still run it.", href: "/guides/pi-po", tone: "cyan", icon: "/icon/pipo.png", not: ["public-cloud"] },
  { id: "ecc", name: "ECC", text: "The ERP before S/4HANA.", href: "/guides/sap-basics", tone: "blue", icon: "/icon/ecc.png", not: ["public-cloud"] },
  { id: "abap", name: "Classic ABAP", text: "Reports, user exits and BAPIs: the code most companies still run.", href: "/guides/abap-basics", tone: "violet", icon: "/icon/abap.png", not: ["public-cloud"] },
  { id: "keyuser", name: "Key user tools", text: "A field or a small rule, added in the browser.", href: "/guides/grow/key-user-tools", tone: "violet", only: ["public-cloud"] },
  { id: "rap", name: "RAP", text: "How new ABAP apps are built: data model, rules, service.", href: "/guides/abap-cloud", tone: "violet", icon: "/icon/rap.png" },
];

/** `moves`: customers leave the first system for the second one. Those lines are dashed. */
export type Link = { from: NodeId; to: NodeId; carries: string; moves?: boolean; step: number };

export const LINKS: Link[] = [
  { from: "s4", to: "cpi", carries: "events, APIs", step: 1 },
  { from: "s4", to: "cap", carries: "OData, events", step: 1 },
  { from: "s4", to: "fiori", carries: "OData", step: 1 },
  { from: "s4", to: "ai", carries: "Joule", step: 1 },
  { from: "s4", to: "abap", carries: "classic code", step: 1 },
  { from: "s4", to: "rap", carries: "ABAP Cloud", step: 1 },
  { from: "ecc", to: "s4", carries: "migration", moves: true, step: 1 },
  { from: "ecc", to: "pipo", carries: "IDocs", step: 2 },
  { from: "pipo", to: "cpi", carries: "migration", moves: true, step: 2 },
  { from: "s4", to: "keyuser", carries: "fields, rules", step: 1 },
];

type XY = [number, number];
type Zone = { name: string; not?: Edition[]; box: [x: number, y: number, w: number, h: number]; /** The name at the bottom, where no line crosses it. */ low?: boolean };
export type Layout = {
  size: XY;
  zones: Zone[];
  at: Record<NodeId, XY>;
  /** Corner points of each line, in the order of LINKS, and where its label stands. */
  routes: { points: XY[]; label: XY }[];
};

export const WIDE: Layout = {
  size: [640, 496],
  zones: [
    { name: "SAP BTP", box: [156, 14, 470, 100] },
    { name: "Before S/4HANA", not: ["public-cloud"], box: [0, 142, 140, 172], low: true },
    { name: "In the ERP", box: [236, 388, 316, 104], low: true },
  ],
  at: { cpi: [232, 72], cap: [390, 72], fiori: [546, 72], pipo: [70, 184], ecc: [70, 254], s4: [390, 254], ai: [566, 254], abap: [314, 444], keyuser: [314, 444], rap: [468, 444] },
  routes: [
    { points: [[374, 254], [374, 164], [246, 164], [246, 72]], label: [306, 164] },
    { points: [[390, 254], [390, 72]], label: [390, 137] },
    { points: [[406, 254], [406, 164], [546, 164], [546, 72]], label: [480, 164] },
    { points: [[390, 254], [566, 254]], label: [486, 254] },
    { points: [[382, 254], [382, 346], [314, 346], [314, 444]], label: [314, 368] },
    { points: [[398, 254], [398, 346], [468, 346], [468, 444]], label: [468, 368] },
    { points: [[70, 254], [390, 254]], label: [234, 254] },
    { points: [[70, 254], [70, 184]], label: [70, 219] },
    { points: [[70, 184], [70, 72], [232, 72]], label: [70, 112] },
    { points: [[382, 254], [382, 346], [314, 346], [314, 444]], label: [314, 368] },
  ],
};

export const NARROW: Layout = {
  size: [350, 440],
  zones: [
    { name: "SAP BTP", box: [0, 0, 350, 86] },
    { name: "Before S/4HANA", not: ["public-cloud"], box: [0, 142, 104, 138], low: true },
    { name: "In the ERP", box: [84, 342, 266, 98], low: true },
  ],
  at: { cpi: [56, 54], cap: [172, 54], fiori: [290, 54], pipo: [52, 176], ecc: [52, 228], s4: [214, 228], ai: [284, 296], abap: [150, 396], keyuser: [158, 396], rap: [294, 396] },
  routes: [
    { points: [[200, 228], [200, 108], [70, 108], [70, 54]], label: [135, 108] },
    { points: [[214, 228], [214, 78], [172, 78], [172, 54]], label: [214, 146] },
    { points: [[228, 228], [228, 108], [290, 108], [290, 54]], label: [262, 108] },
    { points: [[214, 228], [320, 228], [320, 296]], label: [320, 262] },
    { points: [[192, 228], [192, 330], [150, 330], [150, 396]], label: [150, 340] },
    { points: [[206, 228], [206, 340], [294, 340], [294, 396]], label: [256, 340] },
    { points: [[52, 228], [214, 228]], label: [126, 228] },
    { points: [[52, 228], [52, 176]], label: [52, 202] },
    { points: [[38, 176], [38, 54]], label: [38, 108] },
    { points: [[192, 228], [192, 330], [150, 330], [150, 396]], label: [150, 340] },
  ],
};

/** Is it on the map for this edition? */
export const isThere = (x: { only?: Edition[]; not?: Edition[] }, edition: Edition | null) => (x.only ? !!edition && x.only.includes(edition) : !edition || !x.not?.includes(edition));

/** An SVG path through right-angled points, with rounded corners. */
export function route(points: XY[], r = 9): string {
  let d = `M${points[0].join(" ")}`;
  for (let i = 1; i < points.length; i++) {
    const [p, next] = [points[i], points[i + 1]];
    if (!next) return `${d}L${p.join(" ")}`;
    const back = toward(p, points[i - 1], r);
    d += `L${back.join(" ")}Q${p.join(" ")} ${toward(p, next, r).join(" ")}`;
  }
  return d;
}

function toward([x, y]: XY, [tx, ty]: XY, r: number): XY {
  const length = Math.hypot(tx - x, ty - y) || 1;
  const k = Math.min(r, length / 2) / length;
  return [x + (tx - x) * k, y + (ty - y) * k];
}
