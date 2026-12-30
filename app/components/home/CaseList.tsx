import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { trackTone } from "@/lib/tones";
import { getTrack } from "@/lib/tracks";
import Glide from "../Glide";
import TrackIcon from "../TrackIcon";
import { CASES } from "./cases";

/** HomeCrew's problems, each with the path that solves it. */
export default function CaseList() {
  return (
    <div className="panel p-1.5">
      <Glide>
        <ol>
          {CASES.filter((c) => isTrackOpen(c.slug)).map((c) => (
            <li key={c.slug} className="border-b border-border last:border-0">
              <Link data-row href={`/guides/${c.slug}`} className="row group grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 px-3.5 py-4 md:grid-cols-[auto_minmax(0,1fr)_auto_auto] md:gap-x-5">
                <TrackIcon slug={c.slug} />
                <span className="min-w-0">
                  <span className="block text-[15.5px] leading-snug text-pretty">{c.situation}</span>
                  <span className="mt-1 block text-[14.5px] leading-normal text-pretty text-muted-foreground">{c.build}</span>
                </span>
                <span data-tone={trackTone(c.slug)} className="chip justify-self-start max-md:col-start-2">
                  {getTrack(c.slug)?.title}
                  <span className="opacity-75">{getPublishedLessons(c.slug).length} lessons</span>
                </span>
                <ArrowRight aria-hidden className="size-4 text-dim transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:text-foreground max-md:hidden" />
              </Link>
            </li>
          ))}
        </ol>
      </Glide>
    </div>
  );
}
