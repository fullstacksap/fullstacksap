"use client";

import { useState, type ReactNode } from "react";

// Module scope survives navigations, so only the very first page skips the
// animation: the hero has its own entrance, and the first paint should be instant.
let firstPage = true;

/** Fades and lifts the new page in after a client-side navigation (see .page-enter). */
export default function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => {
    // On the server (prerender) never animate and never flip the flag: it would
    // leak across pages there and the HTML would not match the first client render.
    if (typeof window === "undefined") return false;
    const run = !firstPage;
    firstPage = false;
    return run;
  });
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
