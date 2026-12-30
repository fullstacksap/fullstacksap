"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useMounted } from "@/lib/store";
import RotatingText from "@/components/reactbits/RotatingText";

// What you learn, in SAP's own terms, one per path area (chosen by Ariff).
const TERMS = [
  "ABAP/UI5 development",
  "ABAP Cloud with RAP",
  "side-by-side extension with CAP",
  "integration with CPI",
  "PI/PO interfaces",
  "BTP administration",
  "SAP Business AI",
  "business processes",
];

/**
 * Ends the hero intro ("…then learn") with React Bits RotatingText on a SAP-blue
 * pill, inline after "learn". The pill lives in a slot as wide as the longest term
 * (an invisible copy of it sizes the slot), so the browser places it once and
 * never re-wraps the paragraph as terms change: right after "learn" when it fits,
 * on the next line when it doesn't. Pauses on hover, and when it isn't on the screen. Screen readers get the list
 * once; with reduced motion it's plain text in the sentence.
 */
export default function RotatingPaths() {
  const mounted = useMounted();
  // The server can't know the setting, so the first render is the same for everybody.
  const reduced = useReducedMotion() && mounted;
  const slot = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    if (!slot.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(slot.current);
    return () => io.disconnect();
  }, [reduced]);

  const all = `${TERMS.slice(0, -1).join(", ")} and ${TERMS.at(-1)}`;
  const longest = TERMS.reduce((a, b) => (b.length > a.length ? b : a));

  if (reduced) return <span className="text-foreground">{all}.</span>;

  return (
    <>
      <span className="sr-only">{all}.</span>
      <span ref={slot} aria-hidden className="inline-grid align-baseline">
        {/* Sizer: same font and pill padding as the real pill, never visible. */}
        <span className="invisible col-start-1 row-start-1 px-[0.28em] py-[0.1em] font-mono font-semibold whitespace-nowrap">
          {longest}
        </span>
        <RotatingText
          texts={TERMS}
          effect="slide"
          rotationInterval={2600}
          staggerDuration={0.012}
          staggerFrom="first"
          pauseOnHover
          auto={seen}
          highlight
          highlightColor="var(--primary)"
          mainClassName="col-start-1 row-start-1 inline-flex justify-self-start font-mono font-semibold whitespace-nowrap text-primary-foreground"
          splitLevelClassName="overflow-hidden pb-0.5"
        />
      </span>
    </>
  );
}
