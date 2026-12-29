"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import type { Task } from "@/lib/certifications";
import { clearPoints, togglePoint, useCerts } from "@/lib/cert-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import Inline from "../Inline";
import { quietButton } from "../practice/bits";

const clock = (s: number) => `${s < 0 ? "-" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;

/** A practice task with a timer. For a scenario, the points stay hidden until the learner has answered. */
export default function TaskCard({ cert, task, scenario }: { cert: string; task: Task; scenario: boolean }) {
  const key = `${cert}/${task.id}`;
  const mounted = useMounted();
  const store = useCerts().points[key];
  const ticked = mounted ? (store ?? []) : [];
  const [ends, setEnds] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [compare, setCompare] = useState(false);
  const open = !scenario || compare;
  const left = ends ? Math.round((ends - now) / 1000) : task.minutes * 60;

  useEffect(() => {
    if (!ends) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [ends]);

  return (
    <article className="rounded-xl border border-border bg-card p-5">
      <header className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading tracking-[-0.015em] text-[18.5px] font-bold">{task.title}</h3>
        <button
          type="button"
          onClick={() => {
            const t = Date.now();
            setNow(t);
            setEnds(ends ? null : t + task.minutes * 60_000);
          }}
          className={cn(quietButton, ends && "text-foreground", left < 0 && "text-destructive")}
        >
          <Timer aria-hidden className="size-4" />
          {ends ? clock(left) : `Start ${task.minutes} min`}
        </button>
      </header>
      <p className="mb-4 text-[15.5px] leading-relaxed text-prose">
        <Inline>{task.brief}</Inline>
      </p>
      {!open && (
        <>
          <p className="mb-3 text-[14.5px] text-dim">Answer out loud, as if Mr or Ms Avatar were in front of you. Record yourself if you can bear it.</p>
          <button type="button" onClick={() => setCompare(true)} className={quietButton}>
            I&apos;ve answered. Show the points
          </button>
        </>
      )}
      {open && (
        <>
          <p className="label mb-2 text-dim">{scenario ? "Tick what you said" : "Done when"}</p>
          <ul className="space-y-1.5">
            {task.points.map((p, i) => (
              <li key={i}>
                <label className="flex cursor-pointer items-start gap-3 rounded-md py-1 text-[15px] leading-relaxed text-prose">
                  <input type="checkbox" checked={ticked.includes(i)} onChange={() => togglePoint(key, i)} className="mt-1 size-4 shrink-0 accent-primary" />
                  <span className={cn("min-w-0", ticked.includes(i) && "text-dim")}>
                    <Inline>{p}</Inline>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {ticked.length > 0 && (
            <p className="mt-4 flex items-center gap-4 font-mono text-[13px]">
              <span className={ticked.length === task.points.length ? "text-live" : "text-muted-foreground"}>
                {ticked.length} of {task.points.length}
              </span>
              <button type="button" onClick={() => clearPoints(key)} className="text-dim underline-offset-4 hover:text-foreground hover:underline">
                Clear
              </button>
            </p>
          )}
        </>
      )}
    </article>
  );
}
