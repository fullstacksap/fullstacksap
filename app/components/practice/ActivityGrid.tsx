"use client";

import { dayKey, streakOf, useActivity } from "@/lib/activity";
import { useMounted } from "@/lib/store";

const WEEKS = 26;

/** One square for each day of the last weeks, darker when more was solved. */
export default function ActivityGrid() {
  const days = useActivity();
  const mounted = useMounted();
  const now = mounted ? new Date() : new Date(2027, 0, 1);
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay() - (WEEKS - 1) * 7);
  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return { key: dayKey(d), future: d > now, count: mounted ? (days[dayKey(d)] ?? 0) : 0 };
  });
  const streak = mounted ? streakOf(days, now) : 0;
  const active = Object.keys(days).length;

  return (
    <div>
      <p className="mb-3 text-[14px]">
        {streak ? `${streak} ${streak === 1 ? "day" : "days"} in a row` : "No streak yet"}
        <span className="ml-3 text-dim">{mounted && active ? `${active} active ${active === 1 ? "day" : "days"}` : "Solve one today to start"}</span>
      </p>
      <div role="img" aria-label={`Activity of the last ${WEEKS} weeks`} className="grid w-fit grid-flow-col grid-rows-7 gap-[3px]">
        {cells.map((c, i) => (
          <span
            key={i}
            title={c.future || !mounted ? undefined : `${c.key}: ${c.count}`}
            // Narrow screens show the last 16 weeks.
            className={`${i < (WEEKS - 16) * 7 ? "max-lg:hidden " : ""}size-[11px] rounded-[2.5px] ${c.future ? "bg-transparent" : c.count === 0 ? "bg-foreground/8" : c.count < 3 ? "bg-live/50" : "bg-live"}`}
          />
        ))}
      </div>
    </div>
  );
}
