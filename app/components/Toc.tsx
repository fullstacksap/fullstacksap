"use client";

import { useEffect, useRef, useState } from "react";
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

  // The mark on the rail slides to the part you're reading.
  const list = useRef<HTMLOListElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const [link, m] = [list.current?.querySelector<HTMLElement>("[aria-current]"), mark.current];
    if (!link || !m) return;
    m.style.transform = `translateY(${link.offsetTop + 4}px)`;
    m.style.height = `${link.offsetHeight - 8}px`;
  }, [at]);

  return (
    <>
      <span aria-hidden className="read-bar" />
      <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100svh-7rem)] self-start overflow-y-auto max-lg:hidden">
        <ol ref={list} className="relative">
          <span ref={mark} aria-hidden className="absolute top-0 left-0 w-[2px] rounded-full bg-foreground transition-[transform,height] duration-(--dur-base) ease-(--ease-out)" />
          {items.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={at === h.id ? "location" : undefined}
                className={cn("block rounded-sm py-1.5 pl-4 text-[13px] leading-snug text-dim transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", at === h.id && "text-foreground")}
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
