"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { primaryButton, quietButton } from "../practice/bits";
import CodeWindow from "./CodeWindow";
import HeroDots from "./HeroDots";
import { SapMark } from "./SapMark";
import SystemMap from "./SystemMap";
import { SAP_FLOW } from "./sap-flow-steps";
import { useSapSound } from "./useSapSound";

/** First-load entrance step (see .enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** "SAP" is a switch. Press the letters and the map comes on, starting at S/4HANA. */
export default function Hero({ lessons }: { lessons: number }) {
  const [on, setOn] = useState(false);
  const reduceMotion = useReducedMotion();
  const playOn = useSapSound("/sounds/sap-on.mp3");
  const playOff = useSapSound("/sounds/sap-off.mp3");

  const toggle = () => {
    if (!reduceMotion) (on ? playOff : playOn)();
    setOn(!on);
  };

  return (
    <section className="relative overflow-hidden">
      <HeroDots />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 gap-y-14 pt-24 lg:min-h-[min(100svh,900px)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:pt-20 lg:pb-6 xl:gap-x-16 xl:grid-cols-[minmax(0,31rem)_minmax(0,1fr)]">
        <div>
          <h1 style={step(0)} className="enter text-[clamp(32px,3.4vw,44px)] leading-[1.08]">
            Connecting the dots in <span className="sr-only">SAP</span>
          </h1>
          <button
            type="button"
            aria-pressed={on}
            aria-label="SAP: switch the system map on or off"
            onClick={toggle}
            style={step(1)}
            className="enter mt-5 block w-[min(70vw,17.5rem)] cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <SapMark lit={on} />
          </button>
          <p style={step(2)} className="enter mt-6 max-w-[29rem] text-[16px] leading-relaxed text-pretty text-muted-foreground">
            A free, open-source path into SAP. {lessons} lessons, from what SAP is to code that runs in your browser.
          </p>
          <div style={step(3)} className="enter mt-5 flex gap-2.5">
            <Link href="/guides/sap-basics" className={primaryButton}>
              Start from zero
            </Link>
            <Link href="/practice" className={quietButton}>
              Write some ABAP
            </Link>
          </div>
          <div style={step(4)} className="enter mt-7">
            <CodeWindow steps={SAP_FLOW} label="From cf login to a RAP service" />
          </div>
        </div>
        <div style={step(2)} className="enter">
          <SystemMap on={on} />
        </div>
      </div>
    </section>
  );
}
