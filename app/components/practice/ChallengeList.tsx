"use client";

import { useState } from "react";
import Link from "next/link";
import { Brain, Check, Database, FileCode, Globe, Table, Type, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta } from "@/lib/practice";
import type { Tone } from "@/lib/tones";
import Glide from "../Glide";
import Spotlight from "../Spotlight";
import { EngineTag, Level } from "./bits";

const ENGINES = [
  ["all", "All"],
  ["abap", "ABAP"],
  ["odata", "OData"],
  ["xpath", "XPath"],
] as const;
const LEVELS = [
  ["all", "Any level"],
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;

/** The sets. A new challenge finds its own set, from its language and topics: the first one that fits. */
const SETS: { id: string; title: string; text: string; tone: Tone; icon: LucideIcon; has: (c: ChallengeMeta) => boolean }[] = [
  { id: "odata", title: "Ask the service", text: "One URL that returns what the app needs.", tone: "teal", icon: Globe, has: (c) => c.engine === "odata" },
  { id: "xpath", title: "Find it in the XML", text: "Every iFlow router starts with one.", tone: "cyan", icon: FileCode, has: (c) => c.engine === "xpath" },
  { id: "sql", title: "Ask the database", text: "Let it do the work before the data travels.", tone: "violet", icon: Database, has: (c) => c.topics.includes("ABAP SQL") },
  { id: "hard", title: "Think first", text: "The code is short. Finding it isn't.", tone: "violet", icon: Brain, has: (c) => c.difficulty === "hard" },
  { id: "tables", title: "Work in tables", text: "Sort, group and look up in internal tables.", tone: "violet", icon: Table, has: (c) => c.topics.some((t) => /table|sort|VALUE/i.test(t)) },
  { id: "start", title: "Text, numbers, decisions", text: "Start here if it's your first time.", tone: "violet", icon: Type, has: () => true },
];
/** The order to take them in. */
const ORDER = ["start", "tables", "sql", "odata", "xpath", "hard"].map((id) => SETS.find((s) => s.id === id)!);
const setOf = (c: ChallengeMeta) => SETS.find((s) => s.has(c))!.id;

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-[10px] bg-hover p-0.5">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className="h-8 rounded-[8px] px-2.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_0_0_1px_var(--border),0_1px_2px_var(--shade)] sm:px-3 pointer-coarse:h-10"
        >
          {text}
        </button>
      ))}
    </div>
  );
}

const COLS = "grid-cols-[1.25rem_minmax(0,1fr)_auto] md:grid-cols-[1.25rem_1.75rem_minmax(0,1.1fr)_minmax(0,1fr)_5rem_5.5rem]";

/** All challenges: six sets on top, and one table they filter. */
export default function ChallengeList({ challenges }: { challenges: ChallengeMeta[] }) {
  const [set, setSet] = useState<string | null>(null);
  const [engine, setEngine] = useState<(typeof ENGINES)[number][0]>("all");
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>("all");
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const store = usePractice().solved;
  const solved = mounted ? store : {};
  const rows = challenges.filter((c) => (!set || setOf(c) === set) && (engine === "all" || c.engine === engine) && (level === "all" || c.difficulty === level) && (!open || !solved[c.slug]));
  const count = challenges.filter((c) => solved[c.slug]).length;

  /** A set has its own language, so choosing one resets the other filters. */
  const choose = (id: string) => {
    setSet(set === id ? null : id);
    setEngine("all");
    setLevel("all");
  };

  return (
    <>
      <Spotlight className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {ORDER.map((s) => {
          const all = challenges.filter((c) => setOf(c) === s.id);
          const done = all.filter((c) => solved[c.slug]).length;
          return (
            <button
              key={s.id}
              type="button"
              data-tone={s.tone}
              aria-pressed={set === s.id}
              onClick={() => choose(s.id)}
              className="panel tint lit flex cursor-pointer flex-col items-start p-4 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:shadow-[0_0_0_1.5px_var(--tone)]"
            >
              <s.icon aria-hidden className="mb-3.5 size-4.5 text-tone" />
              <span className="text-[14.5px] leading-snug font-medium text-pretty">{s.title}</span>
              <span className="mt-1.5 mb-5 text-[13.5px] leading-normal text-pretty text-muted-foreground">{s.text}</span>
              <span className="mt-auto flex w-full items-center gap-3 text-[13px] text-dim tabular-nums">
                <span aria-hidden className="h-1 flex-1 overflow-hidden rounded-full bg-tone/18">
                  <span className="block h-full rounded-full bg-tone transition-[width] duration-(--dur-slow)" style={{ width: `${(done / all.length) * 100}%` }} />
                </span>
                {done}/{all.length}
              </span>
            </button>
          );
        })}
      </Spotlight>

      <div className="panel">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-border p-3">
          <Choice label="Language" options={ENGINES} value={engine} onChange={(v) => (setSet(null), setEngine(v))} />
          <Choice label="Level" options={LEVELS} value={level} onChange={setLevel} />
          <label className="flex items-center gap-2 text-[14px] text-muted-foreground transition-colors hover:text-foreground pointer-coarse:h-10">
            <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} className="size-4 accent-primary" />
            Not solved yet
          </label>
          <p className="mr-2 ml-auto text-[13.5px] text-dim tabular-nums" aria-live="polite">
            {rows.length < challenges.length && `${rows.length} shown, `}
            {count} of {challenges.length} solved
          </p>
        </div>
        <div aria-hidden className={cn("grid gap-x-4 border-b border-border px-5 py-2.5 text-[13px] text-dim max-md:hidden", COLS)}>
          <span />
          <span>#</span>
          <span>Challenge</span>
          <span>Topics</span>
          <span>Language</span>
          <span>Level</span>
        </div>
        <Glide className="p-1.5">
          <ul>
            {rows.map((c) => (
              <li key={c.slug} className="border-b border-border last:border-0">
                <Link data-row href={`/practice/${c.slug}`} className={cn("row group items-center gap-x-4 px-3.5 py-3", COLS)}>
                  {solved[c.slug] ? <Check aria-label="Solved" className="size-4 text-live" /> : <span aria-hidden className="mx-auto size-1.5 rounded-full bg-foreground/20" />}
                  <span className="font-mono text-[13px] text-dim tabular-nums max-md:hidden">{c.number}</span>
                  <span className="min-w-0 text-[15px] font-medium transition-colors group-hover:text-brand">{c.title}</span>
                  <span className="truncate text-[13.5px] text-dim max-md:hidden">{c.topics.join(", ")}</span>
                  <span className="max-md:hidden">
                    <EngineTag engine={c.engine} />
                  </span>
                  <Level level={c.difficulty} />
                </Link>
              </li>
            ))}
          </ul>
        </Glide>
        {rows.length === 0 && <p className="py-14 text-center text-[15px] text-muted-foreground">Nothing left here. Change a filter.</p>}
      </div>
    </>
  );
}
