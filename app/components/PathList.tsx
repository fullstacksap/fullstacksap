import Link from "next/link";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import type { Track } from "@/lib/tracks";
import Glide from "./Glide";
import PathTicks from "./progress/PathTicks";

/** Learning paths as a list: number, name, one sentence, and a tick for every lesson. */
export default function PathList({ paths }: { paths: { track: Track; n: number; text: string }[] }) {
  return (
    <Glide className="-mx-3 md:-mx-4">
      <ol>
        {paths.map(({ track, n, text }) => (
          <li key={track.slug} className="border-b border-border last:border-0">
            <Link data-row href={`/guides/${track.slug}`} className="row grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 px-3 py-4 md:grid-cols-[1.5rem_15rem_minmax(0,1fr)_auto] md:px-4">
              <span className="font-mono text-[13px] text-dim tabular-nums max-md:hidden">{n}</span>
              <h3 className="text-[15px]">{track.title}</h3>
              <span className="text-[14.5px] leading-normal text-pretty text-muted-foreground max-md:col-span-2 max-md:row-start-2">{text}</span>
              <PathTicks track={track.slug} lessons={getPublishedLessons(track.slug).map((l) => l.slug)} planned={getLessons(track.slug).length} />
            </Link>
          </li>
        ))}
      </ol>
    </Glide>
  );
}
