"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Glide from "../Glide";
import { Level } from "./bits";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta } from "@/lib/practice";

const LEVELS = [
  ["all", "Any level"],
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;

/** The sets, in the order to take them. A new challenge finds its own set, from its language and topics. */
const SETS: { id: string; title: string; text: string; has: (c: ChallengeMeta) => boolean }[] = [
  { id: "odata", title: "Ask the service", text: "OData. One URL that returns what the app needs, and nothing more.", has: (c) => c.engine === "odata" },
  { id: "xpath", title: "Find it in the XML", text: "XPath. Every iFlow router and every mapping starts with one.", has: (c) => c.engine === "xpath" },
  { id: "sql", title: "Ask the database", text: "ABAP SQL. Let the database do the work before the data reaches your program.", has: (c) => c.topics.includes("ABAP SQL") },
  { id: "hard", title: "Think first", text: "ABAP. The code is short. Finding it isn't.", has: (c) => c.difficulty === "hard" },
  { id: "tables", title: "Work in tables", text: "ABAP. Sort, group and look up in internal tables.", has: (c) => c.topics.some((t) => /table|sort|VALUE/i.test(t)) },
  { id: "start", title: "Text, numbers, decisions", text: "ABAP. Start here if it's your first time.", has: () => true },
];
const ORDER = ["start", "tables", "sql", "odata", "xpath", "hard"];

/** All challenges, in sets. */
export default function ChallengeList({ challenges }: { challenges: ChallengeMeta[] }) {
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>("all");
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const store = usePractice().solved;
  const solved = mounted ? store : {};
  const sets = ORDER.map((id) => {
    const set = SETS.find((s) => s.id === id)!;
    return { ...set, all: challenges.filter((c) => SETS.find((s) => s.has(c))!.id === id) };
  });
  const fits = (c: ChallengeMeta) => (level === "all" || c.difficulty === level) && (!open || !solved[c.slug]);
  const count = challenges.filter((c) => solved[c.slug]).length;

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border pb-4">
        <div role="group" aria-label="Level" className="-ml-2.5 flex">
          {LEVELS.map(([id, text]) => (
            <button
              key={id}
              type="button"
              aria-pressed={level === id}
              onClick={() => setLevel(id)}
              className="h-8 rounded-[8px] px-2.5 text-[13.5px] text-dim transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-hover aria-pressed:text-foreground pointer-coarse:h-10"
            >
              {text}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[13.5px] text-dim transition-colors hover:text-foreground">
          <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} className="size-3.5 accent-foreground" />
          Hide what I&apos;ve solved
        </label>
        <p className="label ml-auto text-dim tabular-nums" aria-live="polite">
          {count} of {challenges.length} solved
        </p>
      </div>

      {sets.map((s) => {
        const rows = s.all.filter(fits);
        if (!rows.length) return null;
        const done = s.all.filter((c) => solved[c.slug]).length;
        return (
          <section key={s.id} aria-labelledby={`set-${s.id}`} className="grid gap-x-14 gap-y-4 border-b border-border py-10 last:border-0 md:py-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
            <header>
              <h2 id={`set-${s.id}`} className="text-[15px]">
                {s.title}
              </h2>
              <p className="mt-1 max-w-sm text-[14px] leading-normal text-pretty text-muted-foreground">{s.text}</p>
              <p aria-label={`${done} of ${s.all.length} solved`} className="mt-4 flex gap-[3px]">
                {s.all.map((c) => (
                  <span key={c.slug} aria-hidden className={cn("h-3 w-[3px] rounded-full transition-colors", solved[c.slug] ? "bg-signal" : "bg-foreground/20")} />
                ))}
              </p>
            </header>
            <Glide className="-mx-3 lg:-mt-2.5">
              <ul>
                {rows.map((c) => (
                  <li key={c.slug}>
                    <Link data-row href={`/practice/${c.slug}`} className="row grid-cols-[minmax(0,1fr)_auto] gap-x-6 px-3 py-2.5 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]">
                      <span className={cn("text-[14.5px]", solved[c.slug] && "text-muted-foreground")}>{c.title}</span>
                      <span className="truncate text-[13.5px] text-dim max-sm:hidden">{c.topics.join(", ")}</span>
                      <span className="flex w-10 items-center justify-end self-center">
                        {solved[c.slug] ? <Check aria-label="Solved" className="size-4 text-signal" /> : <Level level={c.difficulty} quiet />}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Glide>
          </section>
        );
      })}
      {!challenges.some(fits) && <p className="py-16 text-center text-[14.5px] text-muted-foreground">Nothing left here. Change the filter.</p>}
    </>
  );
}
