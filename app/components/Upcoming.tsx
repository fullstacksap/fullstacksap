import type { ReactNode } from "react";

/**
 * A roadmap item that is not written yet: blurred, not clickable, and hidden
 * from screen readers apart from its label.
 */
export default function Upcoming({
  children,
  label = "Upcoming",
  className = "",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative h-full ${className}`}>
      <div aria-hidden className="pointer-events-none h-full opacity-55 blur-[2.5px] select-none">
        {children}
      </div>
      <span className="label absolute top-3 right-3 rounded-full border border-border bg-background/90 px-2.5 py-1 text-[10px] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
