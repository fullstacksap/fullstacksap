"use client";

import { useRef, useState, type CSSProperties } from "react";

const LINES = ["Connecting the", "dots in"];
/** Seconds between two letters, and until one outline is drawn (.hero-line in globals.css). */
const STAGGER = 0.035;
const DRAW = 1.2;

/**
 * The hero's h1. Each letter's outline draws itself in blue, then the fill wipes in from the left.
 * Point at it and the outline draws again. The effect is StrokeText from React Bits, done with CSS,
 * so it starts before any script has loaded. The real text is for screen readers and search engines.
 */
export default function HeroHeadline() {
  const [round, setRound] = useState(0);
  const busyUntil = useRef(0);

  const again = () => {
    const now = performance.now();
    // Not during the first drawing, and not while it's still drawing.
    if (now < 3000 || now < busyUntil.current) return;
    busyUntil.current = now + 1600;
    setRound((r) => r + 1);
  };

  return (
    <h1 className="hero-headline" onPointerEnter={(e) => e.pointerType === "mouse" && again()}>
      <span className="sr-only">Connecting the dots in SAP</span>
      {LINES.map((line, n) => {
        const wait = round || !n ? 0 : LINES[0].length * STAGGER;
        return (
          <svg key={line} aria-hidden className="hero-line">
            <text key={round} y="0.8em" className="hero-line-stroke">
              {[...line].map((c, i) => (
                <tspan key={i} style={{ animationDelay: `${(wait + i * STAGGER).toFixed(3)}s` }}>
                  {c}
                </tspan>
              ))}
            </text>
            <text y="0.8em" className="hero-line-fill" style={{ animationDelay: `${(wait + DRAW + 0.05).toFixed(3)}s` } as CSSProperties}>
              {line}
            </text>
          </svg>
        );
      })}
    </h1>
  );
}
