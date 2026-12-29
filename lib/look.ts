/**
 * Every path and page has one paper colour and one paper object (public/town/<art>.webp,
 * made by scripts/sprites). The same pair shows on its tile, its header and its share image.
 */
export type Tone = "blue" | "sky" | "sun" | "coral" | "mint" | "lilac";
export type Look = { tone: Tone; art: string };

const LOOKS: Record<string, Tone> = {
  // paths
  "sap-basics": "mint",
  "abap-basics": "blue",
  "abap-cloud": "lilac",
  cap: "sun",
  fiori: "coral",
  "integration-suite": "sky",
  "business-ai": "blue",
  "ai-at-work": "sun",
  "beyond-sap": "mint",
  "pi-po": "lilac",
  "btp-admin": "coral",
  // pages
  guides: "lilac",
  practice: "sun",
  certifications: "coral",
  reference: "sky",
  labs: "blue",
  now: "mint",
  "open-source": "sun",
  blog: "lilac",
  progress: "sky",
};

export const look = (name: string): Look => ({ tone: LOOKS[name] ?? "sky", art: name in LOOKS ? name : "guides" });
