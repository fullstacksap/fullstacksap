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
        className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 font-mono text-[13px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
          done
            ? "border-live-border text-live hover:bg-card"
            : "border-border bg-primary text-primary-foreground hover:opacity-90"
        }`}
      >
        <Check aria-hidden className="size-4" />
        {done ? "Done" : "Mark as done"}
      </button>
      <span className="text-[13px] text-dim">
        {done ? "Click again to undo. " : ""}Progress is saved in this browser.
      </span>
    </div>
  );
}
