"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import type { MouseEvent } from "react";

/**
 * Both icons render; CSS shows the right one, so there is no hydration flash.
 *
 * Switching uses the View Transitions API: the browser snapshots the page in the
 * old theme, we swap the theme, and the new one is revealed in a circle that
 * grows from the toggle. Without the API, or with reduced motion, it swaps instantly.
 */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "light" ? "dark" : "light";
    const apply = () => {
      // Set the class ourselves as well, so the new snapshot is guaranteed to be in the new theme.
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
      flushSync(() => setTheme(next));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return apply();

    // Start from the button's centre (keyboard presses have no pointer position).
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className="grid size-9 shrink-0 place-items-center rounded-[9px] text-muted-foreground transition-colors hover:bg-hover hover:text-foreground lg:size-8 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <Sun aria-hidden className="hidden size-4 dark:block" />
      <Moon aria-hidden className="size-4 dark:hidden" />
    </button>
  );
}
