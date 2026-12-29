"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import type { Question } from "@/lib/certifications";
import { recordAnswer, recordExam, useCerts } from "@/lib/cert-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import Inline from "../Inline";
import { primaryButton, quietButton } from "../practice/bits";

type Mode = "learn" | "exam" | "wrong";
type Run = { mode: Mode; items: Question[]; ends?: number };

const EXAM_SIZE = 12;
const SECONDS_EACH = 75;

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const mixed = (qs: Question[]) => shuffle(qs).map((q) => ({ ...q, options: shuffle(q.options) }));

/** Multiple choice: learn with an answer after each question, or a timed round with a result at the end. */
export default function Quiz({ cert, questions, pass, titles }: { cert: string; questions: Question[]; pass: number; titles: Record<string, string> }) {
  const mounted = useMounted();
  const state = useCerts();
  const [run, setRun] = useState<Run | null>(null);
  const wrong = questions.filter((q) => state.answers[`${cert}/${q.id}`] === false);
  const right = questions.filter((q) => state.answers[`${cert}/${q.id}`]).length;

  const start = (mode: Mode) => {
    const items = mode === "wrong" ? mixed(wrong) : mixed(questions).slice(0, mode === "exam" ? EXAM_SIZE : undefined);
    setRun({ mode, items, ends: mode === "exam" ? Date.now() + items.length * SECONDS_EACH * 1000 : undefined });
  };

  if (run) return <Round key={run.items.map((q) => q.id).join()} cert={cert} run={run} pass={pass} titles={titles} onClose={() => setRun(null)} />;

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="mb-1 font-heading tracking-[-0.015em] text-[16.5px] font-bold">{questions.length} questions</p>
      <p className="mb-5 text-[14.5px] text-muted-foreground">
        {mounted && right + wrong.length > 0
          ? `Last time you got ${right} right and ${wrong.length} wrong.${state.best[cert] ? ` Best timed round: ${state.best[cert]}%.` : ""}`
          : "With an explanation for each answer. Your results stay in this browser."}
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => start("learn")} className={primaryButton}>
          Start
        </button>
        <button type="button" onClick={() => start("exam")} className={quietButton}>
          {Math.min(EXAM_SIZE, questions.length)} questions against the clock
        </button>
        {mounted && wrong.length > 0 && (
          <button type="button" onClick={() => start("wrong")} className={quietButton}>
            Repeat the {wrong.length} I got wrong
          </button>
        )}
      </div>
    </div>
  );
}

function Round({ cert, run, pass, titles, onClose }: { cert: string; run: Run; pass: number; titles: Record<string, string>; onClose: () => void }) {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<(number | undefined)[]>([]);
  const [finished, setFinished] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const exam = run.mode === "exam";
  const q = run.items[at];
  const pick = picks[at];
  const left = run.ends ? Math.max(0, Math.round((run.ends - now) / 1000)) : 0;
  const timeUp = exam && left === 0;
  const done = finished || timeUp;

  const score = useMemo(() => run.items.filter((x, i) => picks[i] !== undefined && x.options[picks[i]!].right).length, [run.items, picks]);
  const percent = Math.round((score / run.items.length) * 100);

  useEffect(() => {
    if (!exam || done) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [exam, done]);

  useEffect(() => {
    if (done && exam) recordExam(cert, percent);
    // Only once, when the round ends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function choose(i: number) {
    if (!exam && pick !== undefined) return;
    const next = [...picks];
    next[at] = i;
    setPicks(next);
    recordAnswer(cert, q.id, q.options[i].right);
  }

  if (done) {
    const missed = run.items.map((x, i) => ({ q: x, pick: picks[i] })).filter(({ q: x, pick: p }) => p === undefined || !x.options[p].right);
    return (
      <div className="rounded-xl border border-border bg-card p-5" aria-live="polite">
        <p className={cn("mb-1 font-heading tracking-[-0.015em] text-[28px] font-bold", percent >= pass ? "text-live" : "text-foreground")}>{percent}%</p>
        <p className="mb-5 text-[15px] text-muted-foreground">
          {score} of {run.items.length} right{timeUp && !finished ? ", and the time is up" : ""}.{" "}
          {exam && (percent >= pass ? `The real exam wants ${pass}%.` : `The real exam wants ${pass}%, in a different format. Go through these again.`)}
        </p>
        {missed.length > 0 && (
          <ul className="mb-6 space-y-4 border-t border-border pt-5">
            {missed.map(({ q: x, pick: p }) => (
              <li key={x.id} className="text-[15px] leading-relaxed">
                <p className="mb-1 font-medium">
                  <Inline>{x.question}</Inline>
                </p>
                {p !== undefined && (
                  <p className="text-destructive">
                    You said: <Inline>{x.options[p].text}</Inline>
                  </p>
                )}
                <p className="text-live">
                  Right: <Inline>{x.options.find((o) => o.right)!.text}</Inline>
                </p>
                <Why q={x} titles={titles} />
              </li>
            ))}
          </ul>
        )}
        <button type="button" onClick={onClose} className={primaryButton}>
          Back
        </button>
      </div>
    );
  }

  const last = at === run.items.length - 1;
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 text-[14px] text-dim">
        <span>
          {at + 1} of {run.items.length} · {q.topic}
        </span>
        <span className="flex items-center gap-4">
          {exam && (
            <span className={left < 60 ? "text-destructive" : undefined}>
              {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
            </span>
          )}
          <button type="button" onClick={onClose} className="rounded hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            Stop
          </button>
        </span>
      </div>
      <div className="h-0.5 bg-border" aria-hidden>
        <div className="h-full bg-primary transition-[width]" style={{ width: `${((at + (pick !== undefined ? 1 : 0)) / run.items.length) * 100}%` }} />
      </div>
      <div className="p-5">
        <p className="mb-5 text-[17px] leading-relaxed font-medium">
          <Inline>{q.question}</Inline>
        </p>
        <ul className="space-y-2.5">
          {q.options.map((o, i) => {
            const show = !exam && pick !== undefined;
            return (
              <li key={o.text}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={pick === i}
                  disabled={show}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg border border-border px-4 py-3 text-left text-[15px] leading-relaxed transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    !show && "hover:border-foreground/30",
                    exam && pick === i && "border-foreground",
                    show && o.right && "border-live-border text-live",
                    show && !o.right && pick === i && "border-destructive text-destructive"
                  )}
                >
                  <span aria-hidden className="mt-0.5 w-4 shrink-0">
                    {show && o.right ? <Check className="size-4" /> : show && pick === i ? <X className="size-4" /> : <span className="text-[14px] text-dim">{"abcd"[i]}</span>}
                  </span>
                  <span className="min-w-0">
                    <Inline>{o.text}</Inline>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite">{!exam && pick !== undefined && <Why q={q} titles={titles} className="mt-5 rounded-lg bg-hover px-4 py-3" />}</div>
        <div className="mt-5 flex justify-between gap-3">
          {exam && at > 0 ? (
            <button type="button" onClick={() => setAt(at - 1)} className={quietButton}>
              Back
            </button>
          ) : (
            <span />
          )}
          <button type="button" disabled={!exam && pick === undefined} onClick={() => (last ? setFinished(true) : setAt(at + 1))} className={primaryButton}>
            {last ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Why({ q, titles, className }: { q: Question; titles: Record<string, string>; className?: string }) {
  return (
    <p className={cn("text-[14.5px] leading-relaxed text-prose", className)}>
      <Inline>{q.why}</Inline>
      {q.lesson && titles[q.lesson] && (
        <>
          {" "}
          <Link href={`/guides/${q.lesson}`} className="text-brand hover:underline">
            Lesson: {titles[q.lesson]}
          </Link>
        </>
      )}
    </p>
  );
}
