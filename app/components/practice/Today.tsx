"use client";

import Link from "next/link";
import { pickOfTheDay } from "@/lib/activity";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta } from "@/lib/practice";
import { EngineTag, Level, primaryButton } from "./bits";

/** The challenge of the day: the same one for everybody, a new one at midnight. */
export default function Today({ challenges }: { challenges: ChallengeMeta[] }) {
  const mounted = useMounted();
  const solved = usePractice().solved;
  const c = mounted ? pickOfTheDay(challenges) : challenges[0];
  const done = mounted && Boolean(solved[c.slug]);
  return (
    <div className={mounted ? "" : "invisible"}>
      <p className="mb-2 flex items-center gap-3">
        <Level level={c.difficulty} />
        <EngineTag engine={c.engine} />
      </p>
      <p className="mb-4 font-mono text-[20px] leading-snug font-bold">{c.title}</p>
      <Link href={`/practice/${c.slug}`} className={primaryButton}>
        {done ? "Solved. Look again →" : "Solve today's challenge →"}
      </Link>
    </div>
  );
}
