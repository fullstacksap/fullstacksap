import openSource from "@/content/open-source.json";
import { getAllPosts } from "./blog";
import { getCertifications } from "./certifications";
import { getPublishedLessons, isTrackOpen } from "./guides";
import { ENGINES, getChallenges } from "./practice";
import { IDOC_STATUS, SNIPPETS, TCODES, tcodeSlug, TERMS, termSlug } from "./reference";
import { TRACKS } from "./tracks";

/** Short keys, because the whole list travels to the browser. */
export type SearchItem = {
  /** title */ t: string;
  /** text */ d: string;
  /** address */ u: string;
  /** kind */ k: string;
  /** weight */ w?: number;
  /** shown before you type */ s?: 1;
};

const plain = (s: string) => s.replace(/[`*]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const PAGES: SearchItem[] = [
  { t: "Guides", d: "Step by step, from what SAP is to building apps", u: "/guides", k: "Page", w: 6, s: 1 },
  { t: "Practice", d: "Coding challenges in ABAP, OData and XPath that run in the browser", u: "/practice", k: "Page", w: 6, s: 1 },
  { t: "ABAP playground", d: "An empty editor that runs ABAP online", u: "/practice/playground", k: "Page", w: 6, s: 1 },
  { t: "Certifications", d: "Practise for SAP's new exam format", u: "/certifications", k: "Page", w: 6, s: 1 },
  { t: "Transaction codes", d: "What each tcode is for", u: "/reference/tcodes", k: "Page", w: 6, s: 1 },
  { t: "Glossary", d: "SAP words in plain English", u: "/reference/glossary", k: "Page", w: 6, s: 1 },
  { t: "ABAP cheat sheet", d: "Old and new syntax side by side", u: "/reference/abap-cheat-sheet", k: "Page", w: 6, s: 1 },
  { t: "IDoc status codes", d: "51, 53, 56, 64 and the others", u: "/reference/idoc-status", k: "Page", w: 6 },
  { t: "Right now", d: "Is the SAP BTP trial back? Free offers, events and changes", u: "/now", k: "Page", w: 6, s: 1 },
  { t: "Open source", d: "Tools by SAP and the community", u: "/open-source", k: "Page", w: 6, s: 1 },
  { t: "Break a BTP landscape", d: "Lab: remove one piece and see what stops", u: "/labs/btp-landscape", k: "Lab", w: 5 },
  { t: "Break an iFlow", d: "Lab: an integration flow with seven faults", u: "/labs/iflow", k: "Lab", w: 5 },
  { t: "Your progress", d: "Lessons, challenges and streak, saved in this browser", u: "/progress", k: "Page", w: 4 },
];

export function buildSearchIndex(): SearchItem[] {
  const tracks = TRACKS.filter((t) => isTrackOpen(t.slug));
  return [
    ...PAGES,
    ...tracks.map((t) => ({ t: t.title, d: t.description, u: `/guides/${t.slug}`, k: "Path", w: 5 })),
    ...tracks.flatMap((t) => getPublishedLessons(t.slug).map((l) => ({ t: l.frontmatter.title, d: l.frontmatter.summary ?? "", u: `/guides/${t.slug}/${l.slug}`, k: t.title, w: 4 }))),
    ...getChallenges().map((c) => ({ t: c.title, d: `${ENGINES[c.engine]}, ${c.difficulty}: ${c.topics.join(", ")}`, u: `/practice/${c.slug}`, k: "Challenge", w: 2 })),
    ...getCertifications().map((c) => ({ t: `${c.code} ${c.title}`, d: `Practice exam, pass score ${c.pass}%`, u: `/certifications/${c.slug}`, k: "Certification", w: 4 })),
    ...TCODES.map((t) => ({ t: t.code, d: `${t.name}. ${plain(t.what)}`, u: `/reference/tcodes/${tcodeSlug(t.code)}`, k: "Tcode", w: 3 })),
    ...TERMS.map((t) => ({ t: t.term, d: `${t.aka ? `${t.aka}. ` : ""}${plain(t.is)}`, u: `/reference/glossary#${termSlug(t.term)}`, k: "Word", w: 3 })),
    ...SNIPPETS.map((s) => ({ t: s.title, d: `ABAP, old and new syntax. ${plain(s.note)}`, u: `/reference/abap-cheat-sheet#${s.group.toLowerCase()}`, k: "ABAP", w: 1 })),
    ...IDOC_STATUS.map((s) => ({ t: `IDoc status ${s.status}`, d: s.text, u: `/reference/idoc-status#s${s.status}`, k: "IDoc", w: 1 })),
    ...openSource.map((p) => ({ t: p.name, d: plain(p.what), u: `/open-source#${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, k: "Tool", w: 1 })),
    ...getAllPosts().map((p) => ({ t: p.frontmatter.title, d: p.frontmatter.description, u: `/blog/${p.slug}`, k: "Blog", w: 1 })),
  ];
}
