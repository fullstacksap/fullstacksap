"use client";

import { Check } from "lucide-react";
import { recordActivity } from "@/lib/activity";
import { primaryButton, quietButton } from "../practice/bits";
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
        className={done ? quietButton : primaryButton}
      >
        <Check aria-hidden className={`size-4 ${done ? "text-signal" : ""}`} />
        {done ? "Done" : "Mark as done"}
      </button>
      <span className="text-[13px] text-dim">
        {done ? "Click again to undo. " : ""}Progress is saved in this browser.
      </span>
    </div>
  );
}
