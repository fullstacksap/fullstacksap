import type { Engine } from "./practice";

/**
 * One colour for each area of SAP. A colour always means the same thing: on the map, on a path,
 * on a challenge, on an exam. The values are in app/globals.css, for light and dark.
 */
export type Tone = "blue" | "cyan" | "teal" | "violet" | "amber" | "rose";

/** Blue: the ERP and the platform. Violet: ABAP. Teal: apps. Rose: screens. Cyan: integration. Amber: AI. */
const TRACK: Record<string, Tone> = {
  "sap-basics": "blue",
  "abap-basics": "violet",
  "abap-cloud": "violet",
  cap: "teal",
  fiori: "rose",
  "integration-suite": "cyan",
  "business-ai": "amber",
  "ai-at-work": "amber",
  "beyond-sap": "teal",
  grow: "blue",
  "pi-po": "cyan",
  "btp-admin": "blue",
};
export const trackTone = (slug: string): Tone => TRACK[slug] ?? "blue";

export const ENGINE_TONE: Record<Engine, Tone> = { abap: "violet", odata: "teal", xpath: "cyan" };
