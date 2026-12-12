"use client";

import { useEffect, useRef, useState } from "react";
import StrokeText from "@/components/reactbits/StrokeText";

const LINES = ["Connecting the", "dots in"];
const TRACKING = -0.045; // em, same as the old CSS headline
const PAD = 0.1; // StrokeText pads its box by 10% of the font size on each side
const STAGGER = 0.035;

/**
 * The hero H1. Each line is a React Bits StrokeText: the outline draws in blue,
 * then the fill wipes in. Both lines share one font size, worked out from the
 * container width (and, on desktop, the viewport height, like the old clamp), so
 * neither line ever scales on its own. The real text is in an sr-only span for
 * search engines and screen readers; the SVG lines are decorative.
 */
export default function HeroHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);
  const [size, setSize] = useState(64);

  useEffect(() => {
    const el = ref.current;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!el || !ctx) return;

    const fit = () => {
      ctx.font = `800 100px ${getComputedStyle(el).fontFamily}`;
      const longest = LINES.reduce((a, b) => (b.length > a.length ? b : a));
      // width of the longest line per 1px of font size, tracking and padding included
      const perPx = ctx.measureText(longest).width / 100 + TRACKING * longest.length + PAD * 2;
      const byWidth = el.clientWidth / perPx;
      const byHeight = window.innerWidth >= 1024 ? window.innerHeight * 0.061 : Infinity;
      setSize(Math.round(Math.max(30, Math.min(76, byWidth, byHeight))));
    };

    fit();
    document.fonts?.ready.then(fit).catch(() => {});
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <h1 ref={ref} className="font-heading">
      <span className="sr-only">Connecting the dots in SAP</span>
      {LINES.map((text, i) => (
        <StrokeText
          key={text}
          text={text}
          decorative
          align="left"
          fontSize={size}
          fontWeight={800}
          letterSpacing={TRACKING * size}
          strokeColor="var(--primary)"
          strokeWidth={Math.max(1, size / 48)}
          drawDuration={1.2}
          fillDelay={0.05}
          stagger={STAGGER}
          delay={i ? LINES[0].length * STAGGER : 0}
          ease="power2.out"
          fillMode="wipe"
          wipeFrom="left"
          hoverRedraw
          // cancel StrokeText's box padding so the glyphs line up with the text below
          style={{ marginLeft: -size * PAD, marginTop: i ? -size * 0.56 : -size * PAD }}
        />
      ))}
    </h1>
  );
}
