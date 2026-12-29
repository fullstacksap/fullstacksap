"use client";

import { lessonKey, useProgress } from "@/lib/progress";

/** "8 lessons", or "3 of 8 done" for somebody who has started. */
export default function PathCount({ track, lessons }: { track: string; lessons: string[] }) {
  const progress = useProgress();
  const done = lessons.filter((l) => progress[lessonKey(track, l)]).length;
  return <>{done ? `${done} of ${lessons.length} done` : `${lessons.length} lessons`}</>;
}
