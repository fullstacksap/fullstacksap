"use client";

import { Check } from "lucide-react";
import { lessonKey, useProgress } from "@/lib/progress";

/** The number in front of a lesson. A done lesson has a check instead. */
export default function LessonNumber({ track, lesson, n }: { track: string; lesson: string; n: number }) {
  const done = Boolean(useProgress()[lessonKey(track, lesson)]);
  return (
    <span className="font-mono text-[13px] text-dim tabular-nums">
      {done ? (
        <>
          <Check aria-hidden className="inline size-3.5 text-signal" />
          <span className="sr-only">Done: lesson {n}</span>
        </>
      ) : (
        n
      )}
    </span>
  );
}
