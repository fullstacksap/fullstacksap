"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { useMounted } from "@/lib/store";

// What you learn, in SAP's own terms, one per path area (chosen by Ariff).
// At most 20 letters: the block stands on the same line as "then learn".
const TERMS = [
  "ABAP/UI5 development",
  "ABAP Cloud with RAP",
  "extensions with CAP",
  "integration with CPI",
  "PI/PO interfaces",
  "BTP administration",
  "SAP Business AI",
  "business processes",
];
const LONGEST = TERMS.reduce((a, b) => (b.length > a.length ? b : a));
const HOLD = 2600;

/**
 * Ends the hero intro ("…then learn") with one term after another on a SAP-blue block. Its letters
 * leave upwards and the next ones come from below. The movement is CSS (.swap in globals.css), so the
 * browser runs it without any script. The block stands in a slot as wide as the longest term, so the
 * paragraph never wraps again. It waits while you point at it and while it's off the screen.
 * Screen readers get the list once, and so does everybody who asked for less motion.
 */
export default function RotatingPaths() {
  const mounted = useMounted();
  // The server can't know the setting, so the first render is the same for everybody.
  const reduced = useReducedMotion() && mounted;
  const slot = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(true);
  const [held, setHeld] = useState(false);
  const [{ at, phase }, setState] = useState<{ at: number; phase: "still" | "out" | "in" }>({ at: 0, phase: "still" });
  const term = TERMS[at];

  useEffect(() => {
    if (!slot.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(slot.current);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced || (phase !== "out" && (held || !seen))) return;
    const next = () => setState(phase === "out" ? { at: (at + 1) % TERMS.length, phase: "in" } : { at, phase: "out" });
    const id = setTimeout(next, phase === "out" ? 200 + term.length * 8 : HOLD);
    return () => clearTimeout(id);
  }, [at, phase, held, seen, reduced, term]);

  const all = `${TERMS.slice(0, -1).join(", ")} and ${TERMS.at(-1)}`;
  if (reduced) return <span className="text-foreground">{all}.</span>;

  return (
    <>
      <span className="sr-only">{all}.</span>
      <span ref={slot} aria-hidden className="inline-grid align-baseline font-mono font-semibold whitespace-nowrap">
        <span className="invisible col-start-1 row-start-1 px-[0.28em] py-[0.1em]">{LONGEST}</span>
        <span
          className="swap col-start-1 row-start-1"
          data-in={phase === "in" || undefined}
          data-out={phase === "out" || undefined}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          style={{ "--n": term.length } as CSSProperties}
        >
          {[...term].map((c, i) => (
            <span key={`${at}-${i}`} style={{ "--i": i } as CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      </span>
    </>
  );
}
