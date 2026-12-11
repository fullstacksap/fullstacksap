"use client";

import { Check } from "lucide-react";
import { lessonKey, useProgress } from "@/lib/progress";

/** Lesson number in a path list, or a check once the lesson is done. */
export default function LessonNumber({ track, lesson, n }: { track: string; lesson: string; n: number }) {
  const done = Boolean(useProgress()[lessonKey(track, lesson)]);
  const num = String(n).padStart(2, "0");
  return done ? (
    <span className="inline-flex items-center gap-1 text-live" title="Done">
      <Check aria-hidden className="size-3.5" />
      <span className="sr-only">Done: lesson </span>
      {num}
    </span>
  ) : (
    <span>{num}</span>
  );
}
