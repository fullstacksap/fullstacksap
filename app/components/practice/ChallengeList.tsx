"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta } from "@/lib/practice";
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

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-lg border border-border p-0.5">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "rounded-md px-2.5 py-1 font-mono text-[12.5px] text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-3",
            value === id && "bg-foreground text-background hover:text-background"
          )}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export default function ChallengeList({ challenges }: { challenges: ChallengeMeta[] }) {
  const [engine, setEngine] = useState<(typeof ENGINES)[number][0]>("all");
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>("all");
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const store = usePractice().solved;
  const solved = mounted ? store : {};
  const rows = challenges.filter((c) => (engine === "all" || c.engine === engine) && (level === "all" || c.difficulty === level) && (!open || !solved[c.slug]));
  const count = challenges.filter((c) => solved[c.slug]).length;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Choice label="Language" options={ENGINES} value={engine} onChange={setEngine} />
        <Choice label="Level" options={LEVELS} value={level} onChange={setLevel} />
        <label className="flex items-center gap-2 text-[14px] text-muted-foreground">
          <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} className="size-4 accent-primary" />
          Not solved yet
        </label>
        <p className="ml-auto font-mono text-[13px] text-dim" aria-live="polite">
          {count} of {challenges.length} solved
        </p>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {rows.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/practice/${c.slug}`}
              className="group grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:grid-cols-[1.5rem_2rem_minmax(0,1fr)_minmax(0,16rem)_4rem_4.5rem]"
            >
              <span className="flex justify-center">
                {solved[c.slug] ? <Check aria-label="Solved" className="size-4 text-live" /> : <span aria-hidden className="size-1.5 rounded-full bg-border" />}
              </span>
              <span className="font-mono text-[12px] text-dim max-md:hidden">{c.number}</span>
              <span className="min-w-0 font-mono text-[15px] font-bold group-hover:text-brand">{c.title}</span>
              <span className="truncate text-[13px] text-dim max-md:hidden">{c.topics.join(" · ")}</span>
              <span className="max-md:hidden">
                <EngineTag engine={c.engine} />
              </span>
              <Level level={c.difficulty} />
            </Link>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="py-10 text-center text-[15px] text-muted-foreground">Nothing left here. Change a filter.</p>}
    </>
  );
}
