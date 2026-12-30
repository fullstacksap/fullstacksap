"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import type { Question } from "@/lib/certifications";
import { dayNumber } from "@/lib/day";
import { recordAnswer } from "@/lib/cert-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import Inline from "../Inline";

export type DailyQuestion = Question & { cert: string; code: string };
export type QuestionDay = { day: number; question: DailyQuestion };

/** One exam question, new every day. The server sends three days and the visitor's own calendar decides. */
export default function AskTile({ days }: { days: QuestionDay[] }) {
  const mounted = useMounted();
  const set = (mounted && days.find((d) => d.day === dayNumber())) || days[1];
  return (
    <div className={cn("w-full p-5 md:p-6", !mounted && "invisible")}>
      <Ask key={set.question.id} q={set.question} day={set.day} />
    </div>
  );
}

function Ask({ q, day }: { q: DailyQuestion; day: number }) {
  const [pick, setPick] = useState<number | null>(null);
  // Same order for everybody today, and the right answer isn't always the first.
  const shift = day % q.options.length;
  const options = [...q.options.slice(shift), ...q.options.slice(0, shift)];
  return (
    <>
      <p className="mb-4 text-[15px] leading-normal font-medium text-pretty">
        <Inline>{q.question}</Inline>
      </p>
      <ul className="space-y-1.5">
        {options.map((o, i) => {
          const open = pick !== null && (o.right || pick === i);
          return (
            <li key={o.text}>
              <button
                type="button"
                disabled={pick !== null}
                onClick={() => {
                  setPick(i);
                  recordAnswer(q.cert, q.id, o.right);
                }}
                className={cn(
                  "flex w-full gap-2.5 rounded-[10px] bg-card px-3 py-2.5 text-left text-[13.5px] leading-normal text-muted-foreground transition-[color,opacity,scale] duration-(--dur-fast) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  pick === null ? "hover:text-foreground active:scale-[0.985]" : !open && "opacity-40",
                  open && (o.right ? "text-live" : "text-destructive")
                )}
              >
                <span aria-hidden className="mt-[3px] grid size-3.5 shrink-0 place-items-center">
                  {open ? o.right ? <Check className="size-3.5" /> : <X className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current opacity-40" />}
                </span>
                <span className="min-w-0">
                  <Inline>{o.text}</Inline>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {pick !== null && (
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
            <Inline>{q.why}</Inline>{" "}
            <Link href={`/certifications/${q.cert}`} className="text-foreground underline decoration-foreground/30 underline-offset-4">
              More for {q.code}
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
