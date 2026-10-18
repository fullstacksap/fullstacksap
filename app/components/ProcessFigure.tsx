"use client";

import { useState } from "react";
import Link from "next/link";
import { FIGURES } from "@/lib/figures";

const mono = "font-mono uppercase tracking-[0.14em]";
const W = 128;
const H = 56;

const pairKey = (a: string, b: string) => [a, b].sort().join("|");

const chip =
  "border px-3 py-2 text-left text-[11px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export default function ProcessFigure() {
  const [figIdx, setFigIdx] = useState(0);
  const [scIdx, setScIdx] = useState(0);
  const [step, setStep] = useState(0);

  const fig = FIGURES[figIdx];
  const sc = fig.scenarios[scIdx];
  const last = sc.fault ? sc.fault.at : sc.steps.length - 1;
  const cur = sc.steps[step];
  const failing = !!sc.fault && step === sc.fault.at;
  const done = !sc.fault && step === last;

  const node = (id: string) => fig.nodes.find((n) => n.id === id)!;

  // Every link on the path, and the ones reached so far.
  const all = new Map<string, [string, string]>();
  const reached = new Set<string>();
  sc.steps.forEach((s, i) => {
    const prev = sc.steps[i - 1];
    if (prev && prev.node !== s.node) {
      const k = pairKey(prev.node, s.node);
      all.set(k, [prev.node, s.node]);
      if (i <= step) reached.add(k);
    }
  });
  const visited = new Set(sc.steps.slice(0, step + 1).map((s) => s.node));

  function pickFigure(i: number) {
    setFigIdx(i);
    setScIdx(0);
    setStep(0);
  }
  function pickScenario(i: number) {
    setScIdx(i);
    setStep(0);
  }

  return (
    <div>
      {/* figure tabs */}
      <div role="group" aria-label="Choose a figure" className="mb-6 flex flex-wrap gap-2">
        {FIGURES.map((f, i) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={i === figIdx}
            onClick={() => pickFigure(i)}
            className={`${chip} ${mono} ${
              i === figIdx
                ? "border-primary bg-primary/10 text-brand"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {f.tab}
          </button>
        ))}
      </div>

      <div className="mb-6 max-w-3xl">
        <p className={`mb-2 text-[10px] text-brand ${mono}`}>{fig.eyebrow}</p>
        <h3 className="mb-2 text-[clamp(22px,2.6vw,30px)] leading-tight font-extrabold tracking-[-0.02em]">
          {fig.title}
        </h3>
        <p className="text-muted-foreground">{fig.blurb}</p>
      </div>

      <div className="relative grid border border-border bg-card/40 lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* scenarios */}
        <div className="border-b border-border p-4 lg:border-r lg:border-b-0">
          <p className={`mb-3 text-[10px] text-dim ${mono}`}>{fig.listTitle}</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {fig.scenarios.map((s, i) => (
              <li key={s.id} className="lg:w-full">
                <button
                  type="button"
                  aria-pressed={i === scIdx}
                  onClick={() => pickScenario(i)}
                  className={`${chip} w-full ${
                    i === scIdx
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span className={`block text-[10.5px] ${mono} ${i === scIdx ? "text-brand" : "text-foreground"}`}>
                    {s.name}
                  </span>
                  <span className="mt-0.5 hidden text-[12px] text-muted-foreground lg:block">
                    {s.blurb}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          {/* diagram: scrolls sideways on narrow screens so the labels stay readable */}
          <div className="-mx-1 overflow-x-auto px-1">
          <svg
            viewBox={fig.viewBox}
            role="img"
            aria-label={`${fig.title}: step ${step + 1} of ${last + 1}, ${cur.title}`}
            className="block h-auto w-full min-w-[540px]"
          >
            {[...all.entries()].map(([k, [a, b]]) => {
              const na = node(a);
              const nb = node(b);
              const on = reached.has(k);
              const bad = failing && on && b === cur.node && a !== b && sc.fault;
              return (
                <line
                  key={k}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  strokeWidth={on ? 2 : 1}
                  strokeDasharray={on ? undefined : "4 4"}
                  style={{
                    stroke: bad ? "var(--destructive)" : on ? "var(--primary)" : "var(--border)",
                    transition: "stroke 250ms ease",
                  }}
                />
              );
            })}

            {fig.nodes.map((n) => {
              const off = sc.off?.includes(n.id);
              const active = n.id === cur.node;
              const bad = active && failing;
              const seen = visited.has(n.id);
              return (
                <g key={n.id} opacity={off ? 0.4 : 1}>
                  <rect
                    x={n.x - W / 2}
                    y={n.y - H / 2}
                    width={W}
                    height={H}
                    strokeWidth={active ? 2 : 1}
                    strokeDasharray={off ? "4 3" : undefined}
                    style={{
                      fill: active ? "color-mix(in oklab, var(--primary) 18%, var(--background))" : "var(--card)",
                      stroke: bad
                        ? "var(--destructive)"
                        : active || seen
                          ? "var(--primary)"
                          : "var(--border)",
                      transition: "all 250ms ease",
                    }}
                  />
                  <text
                    x={n.x}
                    y={n.y - 3}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize="11.5"
                    fontWeight="600"
                    style={{ fill: bad ? "var(--destructive)" : "var(--foreground)" }}
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 13}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize="9"
                    style={{ fill: "var(--dim)" }}
                  >
                    {off ? "not used" : n.sub}
                  </text>
                </g>
              );
            })}
          </svg>
          </div>

          {/* stepper */}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className={`${chip} ${mono} border-border disabled:opacity-40`}
            >
              Back
            </button>
            <div role="group" aria-label="Steps" className="flex min-w-24 flex-1 items-center gap-1.5">
              {Array.from({ length: last + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setStep(i)}
                  aria-label={`Step ${i + 1}`}
                  aria-current={i === step ? "step" : undefined}
                  className={`h-2 flex-1 border transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                    i === step
                      ? failing
                        ? "border-destructive bg-destructive"
                        : "border-primary bg-primary"
                      : i < step
                        ? "border-primary/60 bg-primary/40"
                        : "border-border bg-transparent hover:border-primary/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(last, s + 1))}
              disabled={step === last}
              className={`${chip} ${mono} border-primary text-brand disabled:opacity-40`}
            >
              Next
            </button>
            <span className={`text-[10.5px] text-dim ${mono}`}>
              Step {step + 1} of {last + 1}
            </span>
          </div>

          {/* what is happening */}
          <div
            aria-live="polite"
            className="mt-4 border-t border-border pt-4"
          >
            <p
              className={`mb-1 text-[10px] ${mono} ${failing ? "text-destructive" : "text-brand"}`}
            >
              {failing ? "Fails here" : done ? "Done" : "Now"}
            </p>
            <p className="mb-1 font-semibold">{cur.title}</p>
            <p className="mb-3 text-muted-foreground">{cur.text}</p>
            {cur.check && (
              <p className={`text-[10.5px] text-dim ${mono}`}>
                <span className="mr-2 text-brand">Check</span>
                {cur.check}
              </p>
            )}
            {failing && sc.fault && (
              <div className="mt-4 border border-destructive/40 bg-destructive/5 p-3">
                <p className="mb-2">
                  <span className={`mr-2 text-[10px] text-destructive ${mono}`}>You see</span>
                  {sc.fault.symptom}
                </p>
                <p>
                  <span className={`mr-2 text-[10px] text-brand ${mono}`}>Fix</span>
                  {sc.fault.fix}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className={`text-[10px] text-dim ${mono}`}>
          Simplified for learning · scripted, not a live SAP system · verify against your landscape
        </p>
        {fig.lesson ? (
          <Link href={fig.lesson} className={`text-[11px] text-brand hover:underline ${mono}`}>
            Learn this →
          </Link>
        ) : (
          <span className={`text-[11px] text-dim ${mono}`}>Lesson soon</span>
        )}
      </div>
    </div>
  );
}
