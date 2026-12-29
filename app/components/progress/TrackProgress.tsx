"use client";

import Link from "next/link";
import { lessonKey, useProgress } from "@/lib/progress";

type Item = { slug: string; title: string; order: number };

/** "N of M done" for a path, one segment per live lesson, and the next lesson to open. */
export default function TrackProgress({ track, lessons }: { track: string; lessons: Item[] }) {
  const progress = useProgress();
  const done = lessons.filter((l) => progress[lessonKey(track, l.slug)]);
  const next = lessons.find((l) => !progress[lessonKey(track, l.slug)]);
  const started = done.length > 0;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[26px] border border-border bg-card p-5 md:p-6">
      <div className="min-w-0 flex-1 basis-64">
        <p className="text-[17px] font-semibold">{started ? `${done.length} of ${lessons.length} lessons done` : "You haven't started this path yet."}</p>
        <div className="mt-3 flex max-w-xl gap-1.5" aria-hidden>
          {lessons.map((l) => (
            <span key={l.slug} className={`h-2.5 flex-1 rounded-full ${progress[lessonKey(track, l.slug)] ? "bg-live" : "bg-accent"}`} />
          ))}
        </div>
      </div>
      {next ? (
        <Link href={`/guides/${track}/${next.slug}`} className="key h-12 px-5 text-[16px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          {started ? `Go on with lesson ${next.order}` : `Start with lesson ${next.order}`}
        </Link>
      ) : (
        <p className="text-[16px] font-semibold text-live">You&apos;ve done them all.</p>
      )}
    </div>
  );
}
