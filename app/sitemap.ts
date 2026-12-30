import type { MetadataRoute } from "next";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { getAllPosts } from "@/lib/blog";
import { getCertifications } from "@/lib/certifications";
import { getChallenges } from "@/lib/practice";
import { TCODES, tcodeSlug } from "@/lib/reference";
import { TRACKS } from "@/lib/tracks";
import { absoluteUrl } from "@/lib/seo";

/** Public pages only. Upcoming paths and lessons 404, so they stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/guides", "/practice", "/practice/playground", "/certifications", "/now", "/open-source", "/privacy", "/reference", "/reference/tcodes", "/reference/glossary", "/reference/abap-cheat-sheet", "/reference/idoc-status", "/labs", "/about", "/team", "/support", "/blog", "/labs/btp-landscape", "/labs/iflow"].map((p) => ({ url: absoluteUrl(p) }));

  const guides = TRACKS.filter((t) => isTrackOpen(t.slug)).flatMap((t) => [
    { url: absoluteUrl(`/guides/${t.slug}`) },
    ...getPublishedLessons(t.slug).map((l) => ({
      url: absoluteUrl(`/guides/${t.slug}/${l.slug}`),
      ...(l.frontmatter.lastVerified ? { lastModified: l.frontmatter.lastVerified } : {}),
    })),
  ]);

  const posts = getAllPosts().map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: p.frontmatter.date,
  }));

  const practice = getChallenges().map((c) => ({ url: absoluteUrl(`/practice/${c.slug}`) }));
  const certs = getCertifications().map((c) => ({ url: absoluteUrl(`/certifications/${c.slug}`) }));
  const tcodes = TCODES.map((t) => ({ url: absoluteUrl(`/reference/tcodes/${tcodeSlug(t.code)}`) }));

  return [...pages, ...guides, ...practice, ...certs, ...tcodes, ...posts];
}
