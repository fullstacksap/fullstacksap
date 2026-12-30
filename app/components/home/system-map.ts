import type { Edition } from "@/lib/editions";
import type { Tone } from "@/lib/tones";

/**
 * The map on the landing page. A company needs the same few jobs done in every edition: an ERP, screens,
 * messages to other systems, a place for its own code. What changes is the tool that does the job.
 * So a slot is a job, it keeps its place on the page, and each edition puts its own tool into it.
 */

export type Slot = "erp" | "screens" | "messages" | "code" | "newcode" | "apps" | "ai";
export const SLOTS: Slot[] = ["erp", "screens", "messages", "code", "newcode", "apps", "ai"];

export type Tool = { name: string; sub?: string; text: string; href: string; tone: Tone; icon: string };

const TOOLS = {
  ecc: { name: "ECC", sub: "or S/4HANA", text: "The ERP. Orders, stock and invoices live here.", href: "/guides/sap-basics", tone: "blue", icon: "/icon/ecc.png" },
  s4: { name: "S/4HANA", text: "The ERP. Orders, stock and invoices live here.", href: "/guides/sap-basics", tone: "blue", icon: "/icon/s4hana.png" },
  gui: { name: "SAP GUI", text: "The classic screens, opened with transaction codes.", href: "/guides/sap-basics/getting-around", tone: "rose", icon: "monitor" },
  fiori: { name: "Fiori", text: "The screens people work in, in the browser.", href: "/guides/fiori", tone: "rose", icon: "/icon/fiori.png" },
  pipo: { name: "PI/PO", text: "SAP's integration server from before CPI. It runs next to the ERP.", href: "/guides/pi-po", tone: "cyan", icon: "/icon/pipo.png" },
  cpi: { name: "CPI", text: "Carries messages between SAP and everything else, from the cloud.", href: "/guides/integration-suite", tone: "cyan", icon: "/icon/cpi.png" },
  abap: { name: "Classic ABAP", text: "Reports, user exits and BAPIs: the code most companies still run.", href: "/guides/abap-basics", tone: "violet", icon: "/icon/abap.png" },
  keyuser: { name: "Key user tools", text: "A field or a small rule, added in the browser.", href: "/guides/grow/key-user-tools", tone: "violet", icon: "sliders" },
  rap: { name: "RAP", text: "How new ABAP apps are built: data model, rules, service.", href: "/guides/abap-cloud", tone: "violet", icon: "/icon/rap.png" },
  cap: { name: "CAP", text: "Your own app on BTP, next to the ERP instead of inside it.", href: "/guides/cap", tone: "teal", icon: "/icon/cap.png" },
  ai: { name: "Business AI", text: "Joule, and AI services your own apps can call.", href: "/guides/business-ai", tone: "amber", icon: "sparkles" },
} satisfies Record<string, Tool>;

/** `home`: whose computers the ERP runs on. `job`: the word on the line. */
type EditionMap = { home: string; slots: Partial<Record<Slot, { tool: Tool; job: string }>> };

export const MAPS: Record<Edition, EditionMap> = {
  "on-premise": {
    home: "The company's own servers",
    slots: {
      erp: { tool: TOOLS.ecc, job: "" },
      screens: { tool: TOOLS.gui, job: "screens" },
      messages: { tool: TOOLS.pipo, job: "messages" },
      code: { tool: TOOLS.abap, job: "your code" },
    },
  },
  "private-cloud": {
    home: "Run by SAP, for one company",
    slots: {
      erp: { tool: TOOLS.s4, job: "" },
      screens: { tool: TOOLS.fiori, job: "screens" },
      code: { tool: TOOLS.abap, job: "old code" },
      newcode: { tool: TOOLS.rap, job: "new code" },
      messages: { tool: TOOLS.cpi, job: "messages" },
      apps: { tool: TOOLS.cap, job: "own apps" },
      ai: { tool: TOOLS.ai, job: "AI" },
    },
  },
  "public-cloud": {
    home: "Run by SAP, shared by many companies",
    slots: {
      erp: { tool: TOOLS.s4, job: "" },
      screens: { tool: TOOLS.fiori, job: "screens" },
      code: { tool: TOOLS.keyuser, job: "small changes" },
      newcode: { tool: TOOLS.rap, job: "your code" },
      messages: { tool: TOOLS.cpi, job: "messages" },
      apps: { tool: TOOLS.cap, job: "own apps" },
      ai: { tool: TOOLS.ai, job: "AI" },
    },
  },
};

type XY = [number, number];
type Box = [x: number, y: number, w: number, h: number];
/** Every slot has a place, also when it's empty: it fades where it would stand. Without `btp`, that box is gone. */
type Places = { erpZone: Box; btp?: Box; at: Record<Slot, XY>; lines: Partial<Record<Slot, { points: XY[]; label: XY }>> };
export type Layout = { size: XY; places: Record<Edition, Places> };

const wideCloud: Places = {
  btp: [140, 0, 500, 96],
  erpZone: [0, 166, 640, 244],
  at: { erp: [380, 226], screens: [100, 226], code: [290, 346], newcode: [470, 346], messages: [220, 54], apps: [380, 54], ai: [544, 54] },
  lines: {
    screens: { points: [[380, 226], [100, 226]], label: [218, 226] },
    code: { points: [[370, 226], [370, 286], [290, 286], [290, 346]], label: [290, 308] },
    newcode: { points: [[390, 226], [390, 286], [470, 286], [470, 346]], label: [470, 308] },
    messages: { points: [[362, 226], [362, 132], [220, 132], [220, 54]], label: [286, 132] },
    apps: { points: [[380, 226], [380, 54]], label: [380, 114] },
    ai: { points: [[398, 226], [398, 132], [544, 132], [544, 54]], label: [474, 132] },
  },
};

export const WIDE: Layout = {
  size: [640, 414],
  places: {
    "on-premise": {
      erpZone: [0, 52, 640, 306],
      at: { ...wideCloud.at, erp: [320, 158], screens: [110, 158], messages: [534, 158], code: [320, 288] },
      lines: {
        screens: { points: [[320, 158], [110, 158]], label: [206, 158] },
        messages: { points: [[320, 158], [534, 158]], label: [442, 158] },
        code: { points: [[320, 158], [320, 288]], label: [320, 226] },
      },
    },
    "private-cloud": wideCloud,
    "public-cloud": wideCloud,
  },
};

const narrowCloud: Places = {
  btp: [0, 0, 350, 84],
  erpZone: [0, 150, 350, 252],
  at: { erp: [160, 204], screens: [42, 344], code: [160, 344], newcode: [302, 344], messages: [46, 52], apps: [160, 52], ai: [284, 52] },
  lines: {
    screens: { points: [[146, 204], [146, 266], [42, 266], [42, 344]], label: [42, 296] },
    code: { points: [[160, 204], [160, 344]], label: [160, 296] },
    newcode: { points: [[174, 204], [174, 266], [302, 266], [302, 344]], label: [302, 296] },
    messages: { points: [[146, 204], [146, 126], [46, 126], [46, 52]], label: [92, 126] },
    apps: { points: [[160, 204], [160, 52]], label: [160, 104] },
    ai: { points: [[174, 204], [174, 126], [284, 126], [284, 52]], label: [232, 126] },
  },
};

export const NARROW: Layout = {
  size: [350, 406],
  places: {
    "on-premise": {
      erpZone: [0, 40, 350, 330],
      at: { ...narrowCloud.at, erp: [175, 196], screens: [80, 82], messages: [270, 82], code: [175, 312] },
      lines: {
        screens: { points: [[163, 196], [163, 146], [80, 146], [80, 82]], label: [80, 122] },
        messages: { points: [[187, 196], [187, 146], [270, 146], [270, 82]], label: [270, 122] },
        code: { points: [[175, 196], [175, 312]], label: [175, 256] },
      },
    },
    "private-cloud": narrowCloud,
    "public-cloud": narrowCloud,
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
