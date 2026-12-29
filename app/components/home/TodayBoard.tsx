"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import type { ChallengeMeta } from "@/lib/practice";
import type { Question } from "@/lib/certifications";
import type { Tcode } from "@/lib/reference";
import { dayNumber } from "@/lib/day";
import { recordAnswer } from "@/lib/cert-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import Inline from "../Inline";
import Panel from "./Panel";
import Today from "../practice/Today";

type DailyQuestion = Question & { cert: string; code: string };

export type DaySet = { day: number; challenge: ChallengeMeta; question: DailyQuestion; tcode: Tcode & { slug: string } };

/**
 * Three small things, new every day: one to solve, one to answer, one to know.
 * The page is rebuilt every hour with yesterday, today and tomorrow, and the visitor's own calendar decides.
 */
export default function TodayBoard({ days }: { days: DaySet[] }) {
  const mounted = useMounted();
  const set = (mounted && days.find((d) => d.day === dayNumber())) || days[1];
  const { question: q, tcode: t } = set;
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
      <Panel caption="Solve" meta="1 challenge">
        <div className="p-5">
          <Today challenges={[set.challenge]} />
        </div>
      </Panel>
      <Panel caption="Answer" meta={mounted ? q.code : "1 question"}>
        <div className={cn("p-5", !mounted && "invisible")}>
          <Ask key={q.id} q={q} day={set.day} />
        </div>
      </Panel>
      <Panel caption="Know" meta="1 tcode">
        <div className={cn("p-5", !mounted && "invisible")}>
          <p className="font-mono text-[26px] leading-tight font-extrabold break-all text-brand">{t.code}</p>
          <p className="mb-3 text-[14px] text-dim">{t.name}</p>
          <p className="text-[15px] leading-relaxed text-prose">
            <Inline>{t.what}</Inline> <Inline>{t.when}</Inline>
          </p>
          <Link href={`/reference/tcodes/${t.slug}`} className="mt-4 inline-block text-[14px] text-brand hover:underline">
            More about it →
          </Link>
        </div>
      </Panel>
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
      <p className="mb-4 text-[16px] leading-relaxed font-medium">
        <Inline>{q.question}</Inline>
      </p>
      <ul className="space-y-2">
        {options.map((o, i) => (
          <li key={o.text}>
            <button
              type="button"
              disabled={pick !== null}
              onClick={() => {
                setPick(i);
                recordAnswer(q.cert, q.id, o.right);
              }}
              className={cn(
                "flex w-full items-start gap-2.5 rounded-lg border border-border px-3 py-2 text-left text-[14.5px] leading-relaxed focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                pick === null && "hover:border-foreground/30",
                pick !== null && o.right && "border-live-border text-live",
                pick === i && !o.right && "border-destructive text-destructive"
              )}
            >
              {pick !== null && (o.right || pick === i) && (o.right ? <Check aria-hidden className="mt-1 size-3.5 shrink-0" /> : <X aria-hidden className="mt-1 size-3.5 shrink-0" />)}
              <span className="min-w-0">
                <Inline>{o.text}</Inline>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite">
        {pick !== null && (
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            <Inline>{q.why}</Inline>{" "}
            <Link href={`/certifications/${q.cert}`} className="text-brand hover:underline">
              More for {q.code} →
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
