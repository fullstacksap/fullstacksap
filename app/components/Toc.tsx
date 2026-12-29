"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/headings";
import { cn } from "@/lib/utils";

/** "On this page", beside the text on wide screens. It follows you, and a bar on top of the page shows how far you are. */
export default function Toc({ items }: { items: Heading[] }) {
  const [at, setAt] = useState(items[0]?.id);

  useEffect(() => {
    const update = () => {
      let current = items[0]?.id;
      for (const h of items) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 160) current = h.id;
      }
      setAt(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <>
      <span aria-hidden className="read-bar" />
      <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100svh-7rem)] self-start overflow-y-auto max-lg:hidden">
        <p className="mb-3 text-[15px] font-semibold">On this page</p>
        <ol className="space-y-0.5">
          {items.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={at === h.id ? "location" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-1.5 text-[14.5px] leading-snug text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  at === h.id && "bg-accent font-medium text-foreground"
                )}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
