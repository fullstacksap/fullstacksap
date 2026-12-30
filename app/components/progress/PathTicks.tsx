"use client";

import { lessonKey, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

/** One tick for every lesson: blue when it's done, hollow when it isn't written yet. */
export default function PathTicks({ track, lessons, planned }: { track: string; lessons: string[]; planned: number }) {
  const progress = useProgress();
  const done = lessons.map((l) => Boolean(progress[lessonKey(track, l)]));
  const count = done.filter(Boolean).length;
  return (
    <span className="flex h-[22px] items-center gap-3 text-[13px] text-dim tabular-nums">
      <span aria-hidden className="flex gap-[3px] max-sm:hidden">
        {done.map((d, i) => (
          <span key={lessons[i]} className={cn("h-3 w-[3px] rounded-full", d ? "bg-signal" : "bg-foreground/20")} />
        ))}
        {Array.from({ length: planned - lessons.length }, (_, i) => (
          <span key={i} className="h-3 w-[3px] rounded-full bg-foreground/8" />
        ))}
      </span>
      <span className="w-11 text-right">
        <span className="sr-only">{count ? "Lessons done: " : "Lessons: "}</span>
        {count ? `${count}/${lessons.length}` : lessons.length}
      </span>
    </span>
  );
}
