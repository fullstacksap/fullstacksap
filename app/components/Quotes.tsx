"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const mono = "font-mono uppercase tracking-[0.14em]";

/**
 * Written from what each reader said. Confirm the exact wording (and that
 * they are happy to be quoted) before publishing. Roles only: no names,
 * employers or clients.
 */
const QUOTES = [
  {
    text: "I never knew where to start or where to learn. This helped me understand it far better.",
    role: "Technical consultant",
  },
  {
    text: "I've never seen anything this detailed and structured.",
    role: "Project lead, S/4HANA implementation",
  },
  {
    text: "This helps me understand modern SAP development.",
    role: "SAP PI architect",
  },
];

const FADE_MS = 250;

/**
 * Shows one quote at a time. Clicking it fades to the next one. There is
 * deliberately no indicator: it is a small thing to discover.
 */
export default function Quotes() {
  const reduceMotion = useReducedMotion();
  const [i, setI] = useState(0);
  const [hidden, setHidden] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  function next() {
    if (timer.current) clearTimeout(timer.current);
    if (reduceMotion) return setI((n) => (n + 1) % QUOTES.length);
    setHidden(true);
    timer.current = setTimeout(() => {
      setI((n) => (n + 1) % QUOTES.length);
      setHidden(false);
    }, FADE_MS);
  }

  return (
    <section
      aria-label="What readers say"
      className="relative z-5 border-t border-border px-5 py-14 md:px-10"
    >
      <div className="mx-auto grid w-full max-w-350 gap-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-10">
        <p className={`text-[11px] text-brand ${mono}`}>What readers say</p>

        <button
          type="button"
          onClick={next}
          className="grid cursor-default text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          <span className="sr-only">Show next quote</span>
          {/* All quotes share one grid cell, so the height never jumps. */}
          {QUOTES.map((q, n) => (
            <span
              key={q.role}
              aria-hidden={n !== i}
              className="col-start-1 row-start-1 block transition-opacity ease-out motion-reduce:transition-none"
              style={{
                opacity: n === i && !hidden ? 1 : 0,
                transitionDuration: `${FADE_MS}ms`,
              }}
            >
              <span className="mb-4 block max-w-3xl text-[clamp(20px,2.4vw,28px)] leading-snug italic">
                “{q.text}”
              </span>
              <span className={`block text-[11px] text-dim ${mono}`}>
                {q.role}
              </span>
            </span>
          ))}
        </button>
      </div>
    </section>
  );
}
