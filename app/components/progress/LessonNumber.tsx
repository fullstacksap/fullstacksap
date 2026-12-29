"use client";

import { Check } from "lucide-react";
import { lessonKey, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

/** The numbered block in front of a lesson. A done lesson has a check instead. */
export default function LessonNumber({ track, lesson, n, live = true }: { track: string; lesson: string; n: number; live?: boolean }) {
  const done = Boolean(useProgress()[lessonKey(track, lesson)]);
  return (
    <span
      className={cn(
        "relative grid size-12 shrink-0 place-items-center rounded-[14px] font-heading text-[21px] font-extrabold md:size-14 md:text-[24px]",
        live ? "bg-tone text-on-tone" : "border border-dashed border-border text-dim"
      )}
    >
      {done ? (
        <>
          <Check aria-hidden strokeWidth={3} className="size-6" />
          <span className="sr-only">Done: lesson {n}</span>
        </>
      ) : (
        n
      )}
    </span>
  );
}
