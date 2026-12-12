"use client";

import { useReducedMotion } from "motion/react";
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
 * pill. The pill sits on its own line with a fixed height, so longer terms never
 * reflow the paragraph or push the buttons below. Pauses on hover. Screen readers
 * get the list once; with reduced motion it's plain text in the sentence.
 */
export default function RotatingPaths() {
  const reduced = useReducedMotion();
  const all = `${TERMS.slice(0, -1).join(", ")} and ${TERMS.at(-1)}`;

  if (reduced) return <span className="text-foreground">{all}.</span>;

  return (
    <>
      <span className="sr-only">{all}.</span>
      <span aria-hidden className="mt-2 flex h-[1.7em] items-center">
        <RotatingText
          texts={TERMS}
          effect="slide"
          rotationInterval={2600}
          staggerDuration={0.012}
          staggerFrom="first"
          pauseOnHover
          highlight
          highlightColor="var(--primary)"
          mainClassName="inline-flex font-mono font-semibold whitespace-nowrap text-primary-foreground"
          splitLevelClassName="overflow-hidden pb-0.5"
        />
      </span>
    </>
  );
}
