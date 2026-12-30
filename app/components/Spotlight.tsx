"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A group of cards that share one light. It sits under the pointer, so the edge of the next card
 * lights up before you reach it. Cards opt in with the class `lit`. One listener, no renders.
 */
export default function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Read every position first, then write, so the browser measures the page once.
        const cards = [...el.querySelectorAll<HTMLElement>(".lit")];
        const at = cards.map((c) => c.getBoundingClientRect());
        cards.forEach((c, i) => {
          c.style.setProperty("--mx", `${e.clientX - at[i].left}px`);
          c.style.setProperty("--my", `${e.clientY - at[i].top}px`);
        });
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={box} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
