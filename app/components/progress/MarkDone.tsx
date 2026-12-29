"use client";

import { Check } from "lucide-react";
import { recordActivity } from "@/lib/activity";
import { lessonKey, setLessonDone, useProgress } from "@/lib/progress";

/** "Mark as done" toggle at the end of a lesson. Saved in this browser. */
export default function MarkDone({ track, lesson }: { track: string; lesson: string }) {
  const key = lessonKey(track, lesson);
  const done = Boolean(useProgress()[key]);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        aria-pressed={done}
        onClick={() => {
          setLessonDone(key, !done);
          if (!done) recordActivity();
        }}
        className={`key h-12 px-5 text-[16px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${done ? "[--key-side:#13875c] [--key:#45d9a4] [--on-key:#0d1637]" : ""}`}
      >
        <Check aria-hidden className="size-5" />
        {done ? "Done" : "Mark as done"}
      </button>
      <span className="text-[15px] text-dim">
        {done ? "Click again to undo. " : ""}Progress is saved in this browser.
      </span>
    </div>
  );
}
