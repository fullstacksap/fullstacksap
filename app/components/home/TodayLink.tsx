"use client";

import Link from "next/link";
import { dayNumber } from "@/lib/day";
import { useMounted } from "@/lib/store";

/** Today's challenge, in one line. */
export default function TodayLink({ days }: { days: { day: number; slug: string; title: string }[] }) {
  const mounted = useMounted();
  const today = (mounted && days.find((d) => d.day === dayNumber())) || days[1];
  return (
    <Link href={`/practice/${today.slug}`} className={`label text-dim transition-colors hover:text-foreground ${mounted ? "" : "invisible"}`}>
      Today&apos;s challenge: <span className="text-foreground">{today.title}</span>
    </Link>
  );
}
