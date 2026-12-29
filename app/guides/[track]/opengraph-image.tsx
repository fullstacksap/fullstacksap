import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { TRACKS, getTrack } from "@/lib/tracks";

export const alt = "fullstackSAP learning path";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return TRACKS.filter((t) => isTrackOpen(t.slug)).map((t) => ({ track: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  const live = getPublishedLessons(track).length;
  return ogImage({
    wears: track,
    eyebrow: `${live} free ${live === 1 ? "lesson" : "lessons"}`,
    title: t?.title ?? "Guide",
    description: t?.description,
  });
}
