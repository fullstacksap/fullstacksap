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
    <div className="mb-8 rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="label text-dim">
            Your progress · {done.length} of {lessons.length} live lessons done
          </p>
          <div className="mt-3 flex gap-1" aria-hidden>
            {lessons.map((l) => (
              <span
                key={l.slug}
                className={`h-1.5 w-8 rounded-full ${progress[lessonKey(track, l.slug)] ? "bg-live" : "bg-border"}`}
              />
            ))}
          </div>
        </div>
        {next ? (
          <Link
            href={`/guides/${track}/${next.slug}`}
            className="inline-flex h-10 items-center rounded-lg bg-primary px-4 font-mono text-[13px] text-primary-foreground hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {started ? "Continue" : "Start"}: lesson {String(next.order).padStart(2, "0")} →
          </Link>
        ) : (
          <p className="font-mono text-[13px] text-live">All live lessons done. More are on the way.</p>
        )}
      </div>
    </div>
  );
}
