import Link from "next/link";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import { look } from "@/lib/look";
import type { Track } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import PaperObject from "./PaperObject";
import PathCount from "./progress/PathCount";

/** A learning path as a coloured tile with its paper object. `wide` puts the object beside the text. */
export default function PathTile({ track, text = track.description, wide = false }: { track: Track; text?: string; wide?: boolean }) {
  const { tone, art } = look(track.slug);
  const live = getPublishedLessons(track.slug);
  const planned = getLessons(track.slug).length - live.length;
  return (
    <Link
      href={`/guides/${track.slug}`}
      className={cn(`tile tone-${tone} h-full min-h-40 max-sm:flex-row sm:min-h-72 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none`, wide && "sm:flex-row")}
    >
      <div className={cn("relative z-1 flex min-w-0 flex-col p-5 max-sm:flex-1 max-sm:pr-0 sm:p-6 sm:pb-0", wide && "sm:w-1/2 sm:pb-6")}>
        <h3 className={cn("text-[23px] leading-[1.05] sm:text-[25px] font-extrabold", wide && "sm:text-[42px] sm:leading-[0.98]")}>{track.title}</h3>
        <p className={cn("mt-2.5 text-[15.5px] leading-snug opacity-90", wide && "sm:text-[17px]")}>{text}</p>
        <p className={cn("mt-3 text-[14px] font-semibold max-sm:mt-auto max-sm:pt-3", wide && "sm:mt-auto")}>
          <PathCount track={track.slug} lessons={live.map((l) => l.slug)} />
          {planned > 0 && `, ${planned} on the way`}
        </p>
      </div>
      <PaperObject name={art} sizes="(min-width: 1024px) 280px, 60vw" className={cn("w-[40%] shrink-0 self-end sm:mx-auto sm:mt-auto sm:w-[min(82%,16rem)]", wide && "sm:mt-0 sm:mr-2 sm:w-1/2 sm:max-w-80 sm:self-end")} />
    </Link>
  );
}
