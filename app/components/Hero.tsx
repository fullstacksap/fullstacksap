import { Fragment } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SapSpotlight} from "./sapspotlight";

const LEAD = ["A", "working", "SAP", "+", "AI", "lab,"];
const TAIL = ["not", "just", "a", "blog."];

function Words({ words, start }: { words: string[]; start: number }) {
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span
            className="hero-word"
            style={{ animationDelay: `${0.1 + (start + i) * 0.07}s` }}
          >
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-5 flex min-h-svh flex-col justify-end px-5 pt-24 pb-10 md:px-10 md:pb-12"
    >
      {/* architecture diagram */}
      {/* interactive SAP banner */}
<div className="hero-fade pointer-events-none mb-10 xl:absolute xl:inset-y-0 xl:right-0 xl:mb-0 xl:flex xl:w-1/2 xl:items-center xl:justify-center xl:px-10 xl:pt-24">
  <div className="pointer-events-auto w-full max-w-xl">
    <SapSpotlight />
  </div>
</div>

      <h1 className="mb-10 max-w-160 text-[clamp(38px,6vw,64px)] leading-none font-extrabold tracking-[-0.03em]">
        <Words words={LEAD} start={0} />
        <span className="text-muted-foreground">
          <Words words={TAIL} start={LEAD.length} />
        </span>
      </h1>

      <div className="hero-fade flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xs text-[13px] leading-7 text-muted-foreground">
          Guides, labs and field notes from real SAP work across CPI, ABAP
          Cloud, RAP, CAP and BTP.
        </p>

        <Button
          size="lg"
          nativeButton={false}
          render={<Link href="/guides" />}
          className="rounded-full px-6"
        >
          Browse Guides
        </Button>
      </div>
    </section>
  );
}