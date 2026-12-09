"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

// WebGL: load on the client only; the CSS dot field shows until it is ready.
const DotGrid = dynamic(() => import("@/components/reactbits/DotGrid"), {
  ssr: false,
  loading: () => <div className="dot-field absolute inset-0" />,
});

/** React Bits Dot Grid behind the landing hero, tinted per theme and faded at the edges. */
export default function HeroDots() {
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_65%_40%,#000_25%,transparent_78%)]"
    >
      {/* Dot Grid listens to pointer moves on window, so this layer never blocks clicks. */}
      <div className="absolute inset-0">
        <DotGrid
          key={light ? "light" : "dark"}
          dotSize={3}
          gap={16}
          baseColor={light ? "#d4d4d8" : "#26262c"}
          activeColor={light ? "#0064d9" : "#4c9aff"}
          proximity={120}
          shockRadius={220}
          shockStrength={3}
          glow={0.3}
        />
      </div>
    </div>
  );
}
