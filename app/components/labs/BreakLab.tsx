"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Check, RotateCcw, Shuffle, X } from "lucide-react";

type Mode = "explore" | "mystery";

export type Piece = {
  id: string;
  name: string;
  role: string;
  /** What the learner sees when this piece is broken. */
  symptom: string;
  /** Where the symptom shows up. */
  where: string;
  /** What you'd check on a real system, in order. */
  check: string[];
  /** One line above the symptom. Default: "Stops at 01 Name". */
  outcome?: string;
};

/** What the drawing needs to know. */
export type Machine = { closed: boolean[]; hidden: boolean; onGate: (index: number) => void };

type Props = {
  pieces: Piece[];
  scenario: string;
  heading: string;
  hint: string;
  /** Shown when nothing is broken. */
  success: string;
  /** Which broken piece the user notices. Default: the first one. */
  notice?: (off: Set<string>) => string | undefined;
  /** Later pieces fade when the request never reaches them. */
  fade?: boolean;
  children: (machine: Machine) => ReactNode;
};

/** Inline `code` and <Tcode> markers in the data, rendered as code. */
function Text({ s }: { s: string }) {
  const parts = s.split(/(`[^`]+`|<Tcode>[^<]+<\/Tcode>)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") || p.startsWith("<Tcode>") ? (
          <code key={i} className="rounded bg-background px-1 py-0.5 font-mono text-[0.9em] text-foreground">
            {p.replace(/`|<\/?Tcode>/g, "")}
          </code>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

/** The lab flow every machine shares: break a piece, read the symptom, guess the mystery fault. */
export default function BreakLab({ pieces, scenario, heading, hint, success, notice, fade = true, children }: Props) {
  const [off, setOff] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<Mode>("explore");
  const [mystery, setMystery] = useState<string | null>(null);
  const [guess, setGuess] = useState<string | null>(null);

  const broken: Piece | undefined =
    mode === "mystery"
      ? pieces.find((p) => p.id === mystery)
      : pieces.find((p) => (notice ? p.id === notice(off) : off.has(p.id)));
  const brokenIndex = broken ? pieces.indexOf(broken) : -1;

  const toggle = useCallback((id: string) => {
    setOff((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);
  function newMystery() {
    const pick = pieces[Math.floor(Math.random() * pieces.length)];
    setMode("mystery");
    setMystery(pick.id);
    setGuess(null);
  }
  function reset() {
    setOff(new Set());
    setMode("explore");
    setMystery(null);
    setGuess(null);
  }

  // A hidden fault keeps every gate up and the ball parked, so the machine never gives the answer away.
  const hidden = mode === "mystery" && guess === null;
  const closed = pieces.map((p) => (mode === "mystery" ? guess !== null && p.id === mystery : off.has(p.id)));

  return (
    <div className="space-y-8">
      {children({
        closed,
        hidden,
        onGate: (i) => {
          if (mode === "explore") toggle(pieces[i].id);
          else if (guess === null) setGuess(pieces[i].id);
        },
      })}
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      {/* Pieces, in request order */}
      <section aria-labelledby="pieces" className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 id="pieces" className="label text-dim">
            {mode === "mystery" ? "Which piece is broken? Pick one" : heading}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={newMystery}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 font-mono text-[12px] hover:bg-card"
            >
              <Shuffle aria-hidden className="size-3.5" /> Mystery fault
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 font-mono text-[12px] hover:bg-card"
            >
              <RotateCcw aria-hidden className="size-3.5" /> Reset
            </button>
          </div>
        </div>
        <ol className="space-y-2">
          {pieces.map((p, i) => {
            const isOff = mode === "explore" && off.has(p.id);
            const reached = !fade || brokenIndex === -1 || i <= brokenIndex;
            const picked = guess === p.id;
            return (
              <li key={p.id}>
                {mode === "explore" ? (
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      isOff ? "border-destructive/50 bg-destructive/5" : "border-border bg-card"
                    } ${reached ? "" : "opacity-45"}`}
                  >
                    <input
                      type="checkbox"
                      checked={!isOff}
                      onChange={() => toggle(p.id)}
                      className="mt-1 size-4 accent-[var(--primary)]"
                    />
                    <span className="min-w-0">
                      <span className="block font-mono text-[13.5px] font-bold">
                        {String(i + 1).padStart(2, "0")} {p.name}
                      </span>
                      <span className="mt-0.5 block text-[13.5px] leading-snug text-muted-foreground">{p.role}</span>
                    </span>
                  </label>
                ) : (
                  <button
                    type="button"
                    disabled={guess !== null}
                    onClick={() => setGuess(p.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors ${
                      picked
                        ? p.id === mystery
                          ? "border-live-border bg-card"
                          : "border-destructive/50 bg-destructive/5"
                        : guess && p.id === mystery
                          ? "border-live-border bg-card"
                          : "border-border bg-card hover:border-foreground/30"
                    }`}
                  >
                    <span className="block font-mono text-[13.5px] font-bold">
                      {String(i + 1).padStart(2, "0")} {p.name}
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        {mode === "explore" && (
          <p className="mt-3 text-[13px] text-dim">{hint}</p>
        )}
      </section>

      {/* What happens */}
      <section aria-labelledby="result" aria-live="polite" className="min-w-0">
        <h3 id="result" className="label mb-3 text-dim">
          What happens
        </h3>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-[14.5px] leading-relaxed text-muted-foreground">{scenario}</p>

          {!broken && (
            <p className="mt-4 flex items-center gap-2 font-mono text-[13.5px] text-live">
              <Check aria-hidden className="size-4" /> {success}
            </p>
          )}

          {broken && (mode === "explore" || guess) && (
            <div className="mt-4 space-y-4">
              {mode === "mystery" && (
                <p className={`font-mono text-[13.5px] ${guess === mystery ? "text-live" : "text-destructive"}`}>
                  {guess === mystery ? "Right." : "Not this one."} The broken piece is {String(brokenIndex + 1).padStart(2, "0")}{" "}
                  {broken.name}.
                </p>
              )}
              <div>
                <p className="flex items-center gap-2 font-mono text-[13.5px] text-destructive">
                  <X aria-hidden className="size-4 shrink-0" />{" "}
                  {broken.outcome ?? `Stops at ${String(brokenIndex + 1).padStart(2, "0")} ${broken.name}`}
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed">
                  <Text s={broken.symptom} />
                </p>
                <p className="mt-2 text-[13.5px] text-muted-foreground">
                  <span className="text-dim">Where you see it: </span>
                  <Text s={broken.where} />
                </p>
              </div>
              <div>
                <p className="label mb-2 text-dim">What you&apos;d check</p>
                <ol className="list-decimal space-y-1.5 pl-5 text-[14px] leading-relaxed text-muted-foreground">
                  {broken.check.map((c) => (
                    <li key={c}>
                      <Text s={c} />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {broken && mode === "mystery" && !guess && (
            <div className="mt-4">
              <p className="label mb-2 text-dim">The symptom</p>
              <p className="text-[14.5px] leading-relaxed">
                <Text s={broken.symptom} />
              </p>
              <p className="mt-2 text-[13.5px] text-muted-foreground">
                <span className="text-dim">Where you see it: </span>
                <Text s={broken.where} />
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
    </div>
  );
}
