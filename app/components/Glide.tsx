"use client";

import { useRef, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One highlight for a whole list. It glides to the row you point at or tab to,
 * instead of every row fading its own background in and out.
 * Rows are descendants with `data-row`. Write styles directly: no render for a mouse move.
 */
export default function Glide({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  const to = (target: EventTarget) => {
    const [b, p] = [box.current, pill.current];
    const row = (target as Element).closest<HTMLElement>("[data-row]");
    if (!b || !p || !row) return;
    const [outer, r] = [b.getBoundingClientRect(), row.getBoundingClientRect()];
    // The first time it appears in place. After that it moves.
    p.toggleAttribute("data-moves", p.hasAttribute("data-on"));
    p.style.transform = `translate(${r.left - outer.left}px, ${r.top - outer.top}px)`;
    p.style.width = `${r.width}px`;
    p.style.height = `${r.height}px`;
    p.setAttribute("data-on", "");
  };
  const off = () => pill.current?.removeAttribute("data-on");

  return (
    <div
      ref={box}
      className={cn("glide", className)}
      onPointerOver={(e: PointerEvent) => e.pointerType !== "touch" && to(e.target)}
      onPointerLeave={off}
      onFocus={(e: FocusEvent) => e.target.matches(":focus-visible") && to(e.target)}
      onBlur={off}
    >
      <span ref={pill} aria-hidden className="glide-pill" />
      {children}
    </div>
  );
}
