import type { ReactNode } from "react";

const mono = "font-mono uppercase tracking-[0.14em]";

/**
 * Wraps a roadmap item that is not written yet: blurred, not clickable,
 * hidden from screen readers except for the label.
 */
export default function Upcoming({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className="pointer-events-none blur-[3px] select-none opacity-50">
        {children}
      </div>
      <span
        className={`absolute top-1/2 right-4 -translate-y-1/2 border border-border bg-background px-3 py-1.5 text-[10.5px] text-muted-foreground ${mono}`}
      >
        Upcoming
      </span>
    </div>
  );
}
