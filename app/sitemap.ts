import type { MetadataRoute } from "next";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/guides", "/labs", "/about", "/team", "/support"].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const guides = TRACKS.filter((t) => isTrackOpen(t.slug)).flatMap((t) => [
    { url: `${SITE_URL}/guides/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.8 },
    ...getPublishedLessons(t.slug).map((l) => ({
      url: `${SITE_URL}/guides/${t.slug}/${l.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);

  return [...pages, ...guides];
}
