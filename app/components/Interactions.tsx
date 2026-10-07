"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds `.visible` to `.reveal` / `.reveal-stagger` elements as they scroll into view.
// Re-runs on route change: this component lives in the layout, so without the
// pathname dependency it would only see the first page's elements.
export default function Interactions() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-stagger"
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}