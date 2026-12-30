"use client";

import Link from "next/link";
import { pickOfTheDay } from "@/lib/day";
import { useMounted } from "@/lib/store";
import { usePractice } from "@/lib/practice-store";
import type { ChallengeMeta } from "@/lib/practice";
import { EngineTag, Level, primaryButton, quietButton } from "./bits";

/** The challenge of the day: the same one for everybody, a new one at midnight. */
export default function Today({ challenges }: { challenges: ChallengeMeta[] }) {
  const mounted = useMounted();
  const solved = usePractice().solved;
  const c = mounted ? pickOfTheDay(challenges) : challenges[0];
  const done = mounted && Boolean(solved[c.slug]);
  return (
    <div className={`flex flex-1 flex-col items-start ${mounted ? "" : "invisible"}`}>
      <h2 className="font-mono text-[20px] leading-snug tracking-[-0.035em]">{c.title}</h2>
      <p className="mt-3 mb-7 flex items-center gap-4">
        <Level level={c.difficulty} />
        <EngineTag engine={c.engine} />
      </p>
      <Link href={`/practice/${c.slug}`} className={`${done ? quietButton : primaryButton} mt-auto`}>
        {done ? "Solved. Look again" : "Solve it"}
      </Link>
    </div>
  );
}
