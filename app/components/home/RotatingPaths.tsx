"use client";

import { useReducedMotion } from "motion/react";
import RotatingText from "@/components/reactbits/RotatingText";

// What the paths cover, in learning order. "the functional side" is the process
// knowledge in SAP Basics (Order to Cash, Procure to Pay).
const PATHS = ["ABAP", "RAP", "CAP", "CPI", "PI/PO", "BTP", "Business AI", "the functional side"];

/**
 * The rotating last word of the hero intro (React Bits RotatingText), on a
 * SAP-blue pill that resizes to each word. Screen
 * readers get the whole list once; with reduced motion the list is shown as plain
 * text instead of rotating. Pauses on hover.
 */
export default function RotatingPaths() {
  const reduced = useReducedMotion();
  const all = `${PATHS.slice(0, -1).join(", ")} and ${PATHS.at(-1)}`;

  if (reduced) return <span className="text-foreground">{all}</span>;

  return (
    <>
      <span className="sr-only">{all}</span>
      <span aria-hidden>
        <RotatingText
          texts={PATHS}
          effect="slide"
          rotationInterval={2200}
          staggerDuration={0.018}
          staggerFrom="first"
          pauseOnHover
          highlight
          highlightColor="var(--primary)"
          mainClassName="inline-flex align-baseline font-mono font-semibold text-primary-foreground"
          splitLevelClassName="overflow-hidden pb-0.5"
        />
      </span>
    </>
  );
}
