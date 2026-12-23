import type { MetadataRoute } from "next";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { getAllPosts } from "@/lib/blog";
import { TRACKS } from "@/lib/tracks";
import { absoluteUrl } from "@/lib/seo";

/** Public pages only. Upcoming paths and lessons 404, so they stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/guides", "/labs", "/about", "/team", "/support", "/blog", "/labs/btp-landscape", "/labs/iflow"].map((p) => ({ url: absoluteUrl(p) }));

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

  return [...pages, ...guides, ...posts];
}
