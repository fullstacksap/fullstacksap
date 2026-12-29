"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta, Difficulty } from "@/lib/practice";
import type { Tone } from "@/lib/look";

const LEVELS = [
  ["all", "Any level"],
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;
const BARS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

/** The sets, in the order to take them. A new challenge finds its own set, from its language and topics. */
const SETS: { id: string; title: string; text: string; tone: Tone; has: (c: ChallengeMeta) => boolean }[] = [
  { id: "odata", title: "Ask the service", text: "OData. One URL that returns what the app needs, and nothing more.", tone: "sky", has: (c) => c.engine === "odata" },
  { id: "xpath", title: "Find it in the XML", text: "XPath. Every iFlow router and every mapping starts with one.", tone: "lilac", has: (c) => c.engine === "xpath" },
  { id: "sql", title: "Ask the database", text: "ABAP SQL. Let the database do the work before the data reaches your program.", tone: "mint", has: (c) => c.topics.includes("ABAP SQL") },
  { id: "hard", title: "Think first", text: "ABAP. The code is short. Finding it isn't.", tone: "coral", has: (c) => c.difficulty === "hard" },
  { id: "tables", title: "Work in tables", text: "ABAP. Sort, group and look up in internal tables.", tone: "blue", has: (c) => c.topics.some((t) => /table|sort|VALUE/i.test(t)) },
  { id: "start", title: "Text, numbers, decisions", text: "ABAP. Start here if it's your first time.", tone: "sun", has: () => true },
];
const ORDER = ["start", "tables", "sql", "odata", "xpath", "hard"];

/** All challenges, in sets. A solved one takes the colour of its set. */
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
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div role="group" aria-label="Level" className="flex rounded-2xl border border-border bg-card p-1">
          {LEVELS.map(([id, text]) => (
            <button
              key={id}
              type="button"
              aria-pressed={level === id}
              onClick={() => setLevel(id)}
              className={cn(
                "rounded-xl px-3 py-1.5 text-[15px] font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-4",
                level === id && "bg-foreground text-background hover:text-background"
              )}
            >
              {text}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[15px] text-muted-foreground">
          <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} className="size-4.5 accent-primary" />
          Hide what I&apos;ve solved
        </label>
        <p className="ml-auto text-[15px] text-dim" aria-live="polite">
          {count} of {challenges.length} solved
        </p>
      </div>

      <div className="space-y-4">
        {sets.map((s) => {
          const rows = s.all.filter(fits);
          if (!rows.length) return null;
          const done = s.all.filter((c) => solved[c.slug]).length;
          return (
            <section key={s.id} aria-labelledby={`set-${s.id}`} className={`tone-${s.tone} grid gap-3 rounded-[28px] border border-border bg-card p-3 lg:grid-cols-[17rem_minmax(0,1fr)]`}>
              <div className="flex flex-col rounded-[18px] bg-tone p-5 text-on-tone">
                <h2 id={`set-${s.id}`} className="text-[27px] leading-[1.02] font-extrabold">
                  {s.title}
                </h2>
                <p className="mt-2 mb-5 text-[15px] leading-snug opacity-90">{s.text}</p>
                <div className="mt-auto">
                  <p className="mb-2 text-[14px] font-semibold">
                    {done ? `${done} of ${s.all.length} solved` : `${s.all.length} challenges`}
                  </p>
                  <span aria-hidden className="flex gap-1">
                    {s.all.map((c, i) => (
                      <span key={c.slug} className={cn("h-2 flex-1 rounded-full bg-current", i >= done && "opacity-25")} />
                    ))}
                  </span>
                </div>
              </div>
              <ul className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {rows.map((c) => {
                  const ok = Boolean(solved[c.slug]);
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/practice/${c.slug}`}
                        className={cn(
                          "group flex h-full flex-col sm:min-h-28 rounded-[16px] p-4 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                          ok ? "bg-tone text-on-tone" : "bg-hover hover:bg-accent"
                        )}
                      >
                        <span className="font-heading text-[18px] leading-[1.15] font-bold tracking-[-0.015em]">{c.title}</span>
                        <span className={cn("mt-1 mb-3 text-[14px]", ok ? "opacity-85" : "text-dim")}>{c.topics.join(", ")}</span>
                        <span className="mt-auto flex items-center justify-between text-[14px]">
                          <span className="flex items-center gap-2">
                            <span aria-hidden className="flex items-end gap-0.5">
                              {[1, 2, 3].map((n) => (
                                <span key={n} style={{ height: 4 + n * 3 }} className={cn("w-1.5 rounded-sm bg-current", n > BARS[c.difficulty] && "opacity-25")} />
                              ))}
                            </span>
                            <span className="capitalize">{c.difficulty}</span>
                          </span>
                          {ok && <Check aria-label="Solved" className="size-5" />}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
      {!challenges.some(fits) && <p className="py-10 text-center text-[17px] text-muted-foreground">Nothing left here. Change the filter.</p>}
    </>
  );
}
