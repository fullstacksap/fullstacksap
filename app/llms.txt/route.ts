import { getCertifications } from "@/lib/certifications";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { getChallenges } from "@/lib/practice";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/seo";
import { TRACKS } from "@/lib/tracks";

export const dynamic = "force-static";

/** A plain map of the site for AI assistants (llmstxt.org). */
export function GET() {
  const link = (title: string, path: string, text?: string) => `- [${title}](${absoluteUrl(path)})${text ? `: ${text}` : ""}`;
  const text = [
    "# fullstackSAP",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "Free and open source. Lessons are CC BY 4.0, so quote them with a link. Not affiliated with SAP.",
    "",
    "## Tools and reference",
    link("Practice", "/practice", `${getChallenges().length} coding challenges in ABAP, OData and XPath that run in the browser`),
    link("ABAP playground", "/practice/playground", "run ABAP online without an SAP system"),
    link("Transaction codes", "/reference/tcodes", "what each SAP tcode is for, and what replaces it in the cloud"),
    link("Glossary", "/reference/glossary", "SAP terms in plain English"),
    link("ABAP cheat sheet", "/reference/abap-cheat-sheet", "old and new syntax side by side"),
    link("IDoc status codes", "/reference/idoc-status"),
    link("Right now", "/now", "status of the free SAP trials, events, and changes for developers"),
    link("Open source", "/open-source", "tools for SAP developers"),
    "",
    "## Certification practice",
    ...getCertifications().map((c) => link(`${c.code} ${c.title}`, `/certifications/${c.slug}`)),
    ...TRACKS.filter((t) => isTrackOpen(t.slug)).flatMap((t) => ["", `## ${t.title}`, ...getPublishedLessons(t.slug).map((l) => link(l.frontmatter.title, `/guides/${t.slug}/${l.slug}`, l.frontmatter.summary))]),
    "",
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
