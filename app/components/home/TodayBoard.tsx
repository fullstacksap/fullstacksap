"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import type { ChallengeMeta } from "@/lib/practice";
import type { Question } from "@/lib/certifications";
import type { Tcode } from "@/lib/reference";
import { dayNumber } from "@/lib/day";
import { recordAnswer } from "@/lib/cert-store";
import { usePractice } from "@/lib/practice-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import Inline from "../Inline";

const ENGINE_NAMES = { abap: "ABAP", odata: "OData", xpath: "XPath" } as const;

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
  const solved = usePractice().solved;
  const done = mounted && Boolean(solved[set.challenge.slug]);
  const hidden = !mounted && "invisible";
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]">
      <article className="tile tone-sun min-h-80 p-6 md:p-7">
        <p className="text-[15px] font-semibold">Solve</p>
        <div className={cn("flex flex-1 flex-col", hidden)}>
          <h3 className="mt-3 text-[34px] leading-none font-extrabold text-balance">{set.challenge.title}</h3>
          <p className="mt-3 text-[15.5px]">
            {ENGINE_NAMES[set.challenge.engine]}, {set.challenge.difficulty}
          </p>
          <Link href={`/practice/${set.challenge.slug}`} className="key mt-auto h-12 self-start px-5 text-[15.5px] [--key-side:#050a1f] [--key:#0d1637]">
            {done ? "Solved. Look again" : "Solve it"}
          </Link>
        </div>
      </article>
      <article className="rounded-[26px] border border-border bg-card p-6 md:p-7">
        <p className="mb-3 text-[15px] font-semibold text-dim">Answer</p>
        <div className={cn(hidden)}>
          <Ask key={q.id} q={q} day={set.day} />
        </div>
      </article>
      <article className="tile tone-sky min-h-80 p-6 md:p-7">
        <p className="text-[15px] font-semibold">Know</p>
        <div className={cn("flex flex-1 flex-col", hidden)}>
          <h3 className="mt-3 text-[44px] leading-none font-extrabold break-all">{t.code}</h3>
          <p className="mt-2 text-[15.5px] font-semibold">{t.name}</p>
          <p className="mt-4 mb-6 text-[15.5px] leading-relaxed [&_code]:bg-white/50 [&_code]:text-inherit">
            <Inline>{t.what}</Inline> <Inline>{t.when}</Inline>
          </p>
          <Link href={`/reference/tcodes/${t.slug}`} className="mt-auto self-start text-[15.5px] font-semibold underline decoration-2 underline-offset-4">
            More about {t.code}
          </Link>
        </div>
      </article>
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
      <p className="mb-5 font-heading text-[23px] leading-[1.2] font-bold tracking-[-0.015em]">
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
                "flex w-full items-start gap-2.5 rounded-[14px] border border-border px-3.5 py-2.5 text-left text-[15.5px] leading-relaxed focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                pick === null && "hover:border-brand hover:bg-hover",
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
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            <Inline>{q.why}</Inline>{" "}
            <Link href={`/certifications/${q.cert}`} className="text-brand hover:underline">
              More for {q.code}
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
