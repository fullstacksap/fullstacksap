import type { CSSProperties } from "react";
import Link from "next/link";
import Town from "../town/Town";

/** First-load entrance step (see .enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** The headline on the left, the paper town behind it and to the right. On phones the town stands below. */
export default function Hero({ lessons }: { lessons: number }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-(--sky) to-background to-70% pt-24 lg:h-svh lg:max-h-[980px] lg:min-h-[640px] lg:pt-16">
      <div className="pointer-events-none relative z-1 mx-auto flex h-full max-w-316 flex-col justify-center px-5 md:px-8">
        <h1 style={step(0)} className="enter text-[clamp(58px,min(6.7vw,12.5svh),112px)] leading-[0.88] font-extrabold tracking-[-0.04em]">
          <span className="block">Learn SAP</span> <span className="block">by playing</span> <span className="block">with it.</span>
        </h1>
        <p style={step(1)} className="enter mt-6 max-w-[27rem] text-[18px] leading-relaxed text-pretty text-muted-foreground lg:max-w-[20.5rem]">
          Run ABAP in your browser, break a BTP landscape, take apart an iFlow. {lessons} free lessons go with it, starting from zero.
        </p>
        <div style={step(2)} className="enter mt-8 flex flex-wrap gap-3 sm:gap-4 *:pointer-events-auto">
            <Link href="/guides/sap-basics" className="key h-13 px-5 text-[16.5px] sm:px-6 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              Start from zero
            </Link>
            <Link href="/practice" className="key key-paper h-13 px-5 text-[16.5px] sm:px-6 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              Write some ABAP
            </Link>
        </div>
      </div>
      <Town className="relative mt-2 h-[min(96vw,30rem)] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto" />
    </section>
  );
}
