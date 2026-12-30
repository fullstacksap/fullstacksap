import type { Edition } from "@/lib/editions";
import type { Tone } from "@/lib/tones";

/**
 * The map on the landing page: what works in each edition, and who runs it.
 * On-premise and RISE have the same tools. In RISE, SAP runs the ERP too. In GROW the older tools are gone.
 * A tool that works somewhere must be on that edition's map: leaving it out says it can't be used.
 */

export type ToolId = "erp" | "gui" | "fiori" | "abap" | "rap" | "keyuser" | "pipo" | "cpi" | "cap" | "ai";

export type Tool = {
  name: string;
  text: string;
  href: string;
  tone: Tone;
  icon: string;
  /** The word on its line: the job it does. Tools with the same job share a line, and one of them has the word. */
  job?: string;
  /** The older tool for a job. Dashed on the map, and gone in GROW. */
  old?: boolean;
  /** What's different in one edition. */
  in?: Partial<Record<Edition, { sub?: string; text?: string }>>;
};

export const TOOLS: Record<ToolId, Tool> = {
  erp: { name: "S/4HANA", text: "The ERP. Orders, stock and invoices live here.", href: "/guides/sap-basics", tone: "blue", icon: "/icon/s4hana.png", in: { "on-premise": { sub: "or ECC" } } },
  gui: { name: "SAP GUI", text: "The classic screens, opened with transaction codes.", href: "/guides/sap-basics/getting-around", tone: "rose", icon: "monitor", old: true },
  fiori: { name: "Fiori", text: "The newer screens, in the browser.", href: "/guides/fiori", tone: "rose", icon: "/icon/fiori.png", job: "screens" },
  abap: { name: "Classic ABAP", text: "Reports, user exits and BAPIs: the code most companies still run.", href: "/guides/abap-basics", tone: "violet", icon: "/icon/abap.png", old: true },
  rap: {
    name: "RAP",
    text: "How new ABAP apps are built: data model, rules, service.",
    href: "/guides/abap-cloud",
    tone: "violet",
    icon: "/icon/rap.png",
    job: "your code",
    in: { "on-premise": { text: "How new ABAP apps are built. It needs S/4HANA, ECC doesn't have it." } },
  },
  keyuser: {
    name: "Key user tools",
    text: "A field or a small rule, added in the browser.",
    href: "/guides/grow/key-user-tools",
    tone: "violet",
    icon: "sliders",
    in: { "on-premise": { text: "A field or a small rule, added in the browser. It needs S/4HANA, ECC doesn't have it." } },
  },
  pipo: { name: "PI/PO", text: "The older integration server, next to the ERP. Many interfaces still run on it.", href: "/guides/pi-po", tone: "cyan", icon: "/icon/pipo.png", job: "messages", old: true },
  cpi: { name: "CPI", text: "The newer integration service. It does PI/PO's job from the cloud.", href: "/guides/integration-suite", tone: "cyan", icon: "/icon/cpi.png", job: "messages" },
  cap: { name: "CAP", text: "Your own app, next to the ERP instead of inside it.", href: "/guides/cap", tone: "teal", icon: "/icon/cap.png", job: "own apps" },
  ai: {
    name: "Business AI",
    text: "Joule, and AI services your own apps can call.",
    href: "/guides/business-ai",
    tone: "amber",
    icon: "sparkles",
    job: "AI",
    in: { "on-premise": { text: "Your own apps can call AI on BTP. Joule comes on-premise only for companies that are moving to the cloud." } },
  },
};
/** The key on the BTP box. It isn't a tool, it's how a caller gets in. */
export const OAUTH: Tool = { name: "OAuth", text: "How a caller proves who it is on BTP: with a token that runs out, instead of a password on every call.", href: "/guides/integration-suite/oauth", tone: "blue", icon: "" };

export const TOOL_IDS = Object.keys(TOOLS) as ToolId[];
/** These live on SAP BTP. An on-premise company only has them if it buys BTP. */
export const ON_BTP: ToolId[] = ["cpi", "cap", "ai"];
/** On-premise with BTP. Not an edition: the ERP is the same, and the same people run it. */
export const HYBRID = "the company still runs its own ERP, and connects BTP, which SAP runs. That's not RISE: the ERP hasn't moved.";

/** `erp`: the words in the ERP's box. `gate`: how the ERP and BTP reach each other. */
export const MAPS: Record<Edition, { erp: string; gate: string }> = {
  "on-premise": { erp: "The company's own servers, run by the company", gate: "Cloud Connector" },
  "private-cloud": { erp: "The ERP, for this company alone", gate: "Cloud Connector" },
  "public-cloud": { erp: "The ERP, shared by many companies", gate: "released APIs" },
};

type XY = [number, number];
type Box = [x: number, y: number, w: number, h: number];
type Place = { at: XY; line?: XY[]; label?: XY };
/** `sap`: the frame around everything SAP runs. A tool without a place isn't there. */
type Places = { sap: Box; tools: Partial<Record<ToolId, Place>> };
/** `hybrid`: where the word stands when an on-premise company has added BTP. */
export type Layout = { size: XY; btp: Box; erp: Box; gate: XY; hybrid: XY; editions: Record<Edition, Places> };

const wideTop: Places["tools"] = {
  cpi: { at: [190, 74], line: [[306, 262], [306, 142], [190, 142], [190, 74]], label: [242, 142] },
  cap: { at: [320, 74], line: [[320, 262], [320, 74]], label: [320, 142] },
  ai: { at: [470, 74], line: [[334, 262], [334, 142], [470, 142], [470, 74]], label: [402, 142] },
};
const wideFull: Places["tools"] = {
  ...wideTop,
  erp: { at: [320, 262] },
  gui: { at: [92, 236], line: [[320, 262], [162, 262], [162, 236], [92, 236]] },
  fiori: { at: [92, 288], line: [[320, 262], [162, 262], [162, 288], [92, 288]], label: [204, 262] },
  pipo: { at: [552, 262], line: [[320, 262], [552, 262]], label: [452, 262] },
  abap: { at: [128, 384], line: [[320, 262], [320, 334], [128, 334], [128, 384]] },
  rap: { at: [320, 384], line: [[320, 262], [320, 384]], label: [320, 311] },
  keyuser: { at: [512, 384], line: [[320, 262], [320, 334], [512, 334], [512, 384]] },
};

export const WIDE: Layout = {
  size: [640, 460],
  btp: [10, 26, 620, 86],
  erp: [10, 200, 620, 250],
  gate: [320, 172],
  hybrid: [92, 172],
  editions: {
    "on-premise": { sap: [0, 0, 640, 122], tools: wideFull },
    "private-cloud": { sap: [0, 0, 640, 460], tools: wideFull },
    "public-cloud": {
      sap: [0, 0, 640, 460],
      tools: {
        ...wideTop,
        erp: wideFull.erp,
        fiori: { at: [92, 262], line: [[320, 262], [92, 262]], label: [186, 262] },
        rap: { at: [214, 384], line: [[320, 262], [320, 334], [214, 334], [214, 384]], label: [320, 311] },
        keyuser: { at: [426, 384], line: [[320, 262], [320, 334], [426, 334], [426, 384]] },
      },
    },
  },
};

const narrowTop: Places["tools"] = {
  cpi: { at: [46, 64], line: [[161, 214], [161, 124], [46, 124], [46, 64]], label: [96, 124] },
  cap: { at: [175, 64], line: [[175, 214], [175, 64]], label: [175, 124] },
  ai: { at: [280, 64], line: [[189, 214], [189, 124], [280, 124], [280, 64]], label: [240, 124] },
};
const narrowFull: Places["tools"] = {
  ...narrowTop,
  erp: { at: [175, 214] },
  gui: { at: [58, 304], line: [[148, 214], [148, 268], [58, 268], [58, 304]] },
  fiori: { at: [150, 304], line: [[148, 214], [148, 304]], label: [104, 268] },
  pipo: { at: [298, 304], line: [[175, 214], [298, 214], [298, 304]], label: [298, 264] },
  abap: { at: [71, 408], line: [[218, 214], [218, 364], [71, 364], [71, 408]] },
  rap: { at: [174, 408], line: [[218, 214], [218, 364], [174, 364], [174, 408]], label: [218, 338] },
  keyuser: { at: [277, 408], line: [[218, 214], [218, 364], [277, 364], [277, 408]] },
};

export const NARROW: Layout = {
  size: [350, 462],
  btp: [5, 24, 340, 70],
  erp: [5, 178, 340, 278],
  gate: [175, 152],
  hybrid: [54, 152],
  editions: {
    "on-premise": { sap: [0, 0, 350, 100], tools: narrowFull },
    "private-cloud": { sap: [0, 0, 350, 462], tools: narrowFull },
    "public-cloud": {
      sap: [0, 0, 350, 462],
      tools: {
        ...narrowTop,
        erp: narrowFull.erp,
        fiori: { at: [80, 304], line: [[148, 214], [148, 268], [80, 268], [80, 304]], label: [114, 268] },
        rap: { at: [110, 408], line: [[218, 214], [218, 364], [110, 364], [110, 408]], label: [218, 316] },
        keyuser: { at: [252, 408], line: [[218, 214], [218, 364], [252, 364], [252, 408]] },
      },
    },
  },
};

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
