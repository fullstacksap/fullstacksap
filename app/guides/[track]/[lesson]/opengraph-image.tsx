import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { getPublishedLessons } from "@/lib/guides";
import { TRACKS, getTrack } from "@/lib/tracks";

export const alt = "fullstackSAP lesson";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return TRACKS.flatMap((t) => getPublishedLessons(t.slug).map((l) => ({ track: t.slug, lesson: l.slug })));
}

export default async function Image({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const { track, lesson } = await params;
  const l = getPublishedLessons(track).find((x) => x.slug === lesson);
  const n = String(l?.order ?? 0).padStart(2, "0");
  return ogImage({
    wears: track,
    eyebrow: `${getTrack(track)?.title ?? "Guide"}, lesson ${n}`,
    title: l?.frontmatter.title ?? "Lesson",
    description: l?.frontmatter.summary,
  });
}
