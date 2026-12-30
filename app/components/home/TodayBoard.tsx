"use client";

import Link from "next/link";
import { BookOpen, Code, MessageCircleQuestion } from "lucide-react";
import type { ChallengeMeta } from "@/lib/practice";
import type { Tcode } from "@/lib/reference";
import { dayNumber } from "@/lib/day";
import { useMounted } from "@/lib/store";
import { ENGINE_TONE } from "@/lib/tones";
import { cn } from "@/lib/utils";
import Inline from "../Inline";
import Panel from "../Panel";
import Spotlight from "../Spotlight";
import Today from "../practice/Today";
import { Ask, type DailyQuestion } from "./Ask";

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
    <Spotlight className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
      <Panel title="Solve" meta="1 challenge" icon={<Code />} tone={ENGINE_TONE[set.challenge.engine]} className="lit">
        <div className="flex flex-1 flex-col p-5">
          <Today challenges={[set.challenge]} />
        </div>
      </Panel>
      <Panel title="Answer" meta={mounted ? q.code : "1 question"} icon={<MessageCircleQuestion />} tone="amber" className="lit">
        <div className={cn("p-5", !mounted && "invisible")}>
          <Ask key={q.id} q={q} day={set.day} />
        </div>
      </Panel>
      <Panel title="Know" meta="1 tcode" icon={<BookOpen />} tone="blue" className="lit">
        <div className={cn("flex flex-1 flex-col items-start p-5", !mounted && "invisible")}>
          <p className="font-mono text-[28px] leading-tight font-medium tracking-[-0.03em] break-all text-tone">{t.code}</p>
          <p className="mt-0.5 mb-4 text-[14px] text-dim">{t.name}</p>
          <p className="mb-6 text-[15px] leading-relaxed text-muted-foreground">
            <Inline>{t.what}</Inline> <Inline>{t.when}</Inline>
          </p>
          <Link href={`/reference/tcodes/${t.slug}`} className="mt-auto text-[14px] text-brand underline-offset-4 hover:underline">
            More about {t.code}
          </Link>
        </div>
      </Panel>
    </Spotlight>
  );
}
