import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLessons, getPublishedLessons, getTrackEditions } from "@/lib/guides";
import { trackTone } from "@/lib/tones";
import type { Track } from "@/lib/tracks";
import Editions from "./Editions";
import PathTicks from "./progress/PathTicks";
import Spotlight from "./Spotlight";
import TrackIcon from "./TrackIcon";

/** Learning paths as cards, in the order to take them. `from` is the number of the first one; electives have none. */
export default function PathCards({ paths, from }: { paths: Track[]; from?: number }) {
  return (
    <Spotlight className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {paths.map((t, i) => {
        const editions = getTrackEditions(t.slug);
        return (
        <Link key={t.slug} data-fits={editions.fits.join(" ")} href={`/guides/${t.slug}`} data-tone={trackTone(t.slug)} className="panel tint lit group flex min-h-60 flex-col p-5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <span className="mb-5 flex items-center justify-between">
            <TrackIcon slug={t.slug} />
            {from !== undefined && <span className="font-mono text-[13px] text-dim tabular-nums">{i + from}</span>}
          </span>
          <h3 className="text-[16px] leading-snug">{t.title}</h3>
          <p className="mt-1.5 mb-5 text-[14.5px] leading-normal text-pretty text-muted-foreground">{t.description}</p>
          <span className="mt-auto mb-4 block border-t border-border pt-3.5">
            <Editions {...editions} />
          </span>
          <span className="flex items-center justify-between gap-3">
            <PathTicks track={t.slug} lessons={getPublishedLessons(t.slug).map((l) => l.slug)} planned={getLessons(t.slug).length} />
            <ArrowRight aria-hidden className="size-4 text-dim transition-[translate,color] duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:text-tone" />
          </span>
        </Link>
        );
      })}
    </Spotlight>
  );
}
