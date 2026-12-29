"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type Row = [code: string, name: string];
const ROWS = 5;
const CODE = 6;

const fit = (s: string, n: number) => s.toUpperCase().slice(0, n).padEnd(n, " ");

/** A departure board that keeps changing: transaction codes and what they open. It rests when it's off screen. */
export default function FlapBoard({ rows, width = 21 }: { rows: Row[]; width?: number }) {
  const still = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState(() => rows.slice(0, ROWS));

  useEffect(() => {
    if (still || !box.current) return;
    let seen = false;
    let next = ROWS;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(box.current);
    const id = setInterval(() => {
      if (!seen || document.hidden) return;
      const line = next % ROWS;
      const row = rows[next % rows.length];
      next += 1;
      setLines((old) => old.map((r, i) => (i === line ? row : r)));
    }, 1500);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [rows, still]);

  return (
    <div ref={box} aria-hidden className="flaps">
      {lines.map(([code, name], i) => (
        <p key={i} className="flap-row">
          {[...fit(code, CODE)].map((c, x) => (
            <Flap key={x} c={c} x={x} hot />
          ))}
          <span className="w-[2cqw] shrink-0" />
          {[...fit(name, width)].map((c, x) => (
            <Flap key={x} c={c} x={x + CODE} />
          ))}
        </p>
      ))}
    </div>
  );
}

/** One letter. A new letter is a new element, so its flip plays once. */
const Flap = ({ c, x, hot }: { c: string; x: number; hot?: boolean }) => (
  <span className="flap" data-hot={hot || undefined}>
    <span key={c} style={{ animationDelay: `${x * 24}ms` }}>
      {c === " " ? " " : c}
    </span>
  </span>
);
