import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string };

/** The "## " headings of a lesson, with the ids that rehype-slug gives them. */
export function headings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  for (const line of markdown.replace(/^```[\s\S]*?^```/gm, "").split("\n")) {
    const m = /^(#{1,6}) (.+)$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*]/g, "").trim();
    const id = slugger.slug(text); // every heading counts, or repeated ones get the wrong number
    if (m[1].length === 2) out.push({ id, text });
  }
  return out;
}
