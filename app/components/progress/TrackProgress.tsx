"use client";

import Link from "next/link";
import { lessonKey, useProgress } from "@/lib/progress";
import { primaryButton } from "../practice/bits";

type Item = { slug: string; title: string; order: number };

/** "N of M" for a path, one tick per live lesson, and the next lesson to open. */
export default function TrackProgress({ track, lessons }: { track: string; lessons: Item[] }) {
  const progress = useProgress();
  const done = lessons.filter((l) => progress[lessonKey(track, l.slug)]);
  const next = lessons.find((l) => !progress[lessonKey(track, l.slug)]);
  const started = done.length > 0;

  return (
    <div className="flex items-center gap-4">
      <span aria-hidden className="flex gap-[3px]">
        {lessons.map((l) => (
          <span key={l.slug} className={`h-4 w-[3px] rounded-full ${progress[lessonKey(track, l.slug)] ? "bg-signal" : "bg-foreground/20"}`} />
        ))}
      </span>
      {started && (
        <span className="label text-dim tabular-nums">
          {done.length} of {lessons.length}
        </span>
      )}
      {next && (
        <Link href={`/guides/${track}/${next.slug}`} className={primaryButton}>
          {started ? `Lesson ${next.order}` : "Start"}
        </Link>
      )}
    </div>
  );
}
