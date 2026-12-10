"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useReducedMotion } from "motion/react";

/*
 * Stripe-style system map for the hero, following the original HeroModel's
 * idea (systems connected to each other, not to one hub) and its three link
 * types. Everything is laid out on a 640 x 560 grid; HTML pieces are placed in
 * % of that grid so they line up with the SVG lines at any width.
 */

const W = 640;
const H = 560;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;

type LinkType = "integration" | "migration" | "development";

const GROUPS = [
  { id: "btp", label: "SAP BTP", x: 180, y: 16, w: 444, h: 122 },
  { id: "onprem", label: "On-premise", x: 16, y: 150, w: 140, h: 260 },
  { id: "dev", label: "Develop", x: 250, y: 452, w: 300, h: 100 },
];

const NODES: { id: string; label: string; icon?: string; x: number; y: number; size?: number }[] = [
  { id: "cpi", label: "CPI", icon: "/icon/cpi.png", x: 260, y: 86 },
  { id: "cap", label: "CAP", icon: "/icon/cap.png", x: 402, y: 86 },
  { id: "fiori", label: "Fiori / UI5", icon: "/icon/fiori.png", x: 544, y: 86 },
  { id: "pipo", label: "PI/PO", icon: "/icon/pipo.png", x: 86, y: 210 },
  { id: "ecc", label: "SAP ECC", icon: "/icon/ecc.png", x: 86, y: 320 },
  { id: "s4", label: "S/4HANA", icon: "/icon/s4hana.png", x: 402, y: 320, size: 84 },
  { id: "ai", label: "Business AI", x: 572, y: 320 },
  { id: "abap", label: "ABAP", icon: "/icon/abap.png", x: 320, y: 512 },
  { id: "rap", label: "RAP", icon: "/icon/rap.png", x: 484, y: 512 },
];

/** Orthogonal routes between node centres; tiles sit on top and hide the ends. */
const LINKS: { id: string; d: string; type: LinkType; label: string; lx: number; ly: number }[] = [
  { id: "pipo-ecc", d: "M86 210 V320", type: "integration", label: "IDoc", lx: 86, ly: 265 },
  { id: "pipo-cpi", d: "M86 210 V86 H260", type: "migration", label: "To the cloud", lx: 133, ly: 86 },
  { id: "ecc-s4", d: "M86 320 H402", type: "migration", label: "Migrate", lx: 236, ly: 320 },
  { id: "s4-cpi", d: "M402 320 V200 H260 V86", type: "integration", label: "Events & APIs", lx: 331, ly: 200 },
  { id: "s4-cap", d: "M402 320 V86", type: "integration", label: "Side-by-side", lx: 402, ly: 156 },
  { id: "s4-fiori", d: "M402 320 V200 H544 V86", type: "integration", label: "OData", lx: 473, ly: 200 },
  { id: "s4-ai", d: "M402 320 H572", type: "integration", label: "Joule", lx: 494, ly: 320 },
  { id: "s4-abap", d: "M402 320 V400 H320 V512", type: "development", label: "Classic ABAP", lx: 320, ly: 434 },
  { id: "s4-rap", d: "M402 320 V400 H484 V512", type: "development", label: "ABAP Cloud", lx: 484, ly: 434 },
];

const STROKE: Record<LinkType, { color: string; dash?: string }> = {
  integration: { color: "var(--brand-text)", dash: "2 5" },
  migration: { color: "var(--primary)", dash: "9 6" },
  development: { color: "#3f9aa8" },
};

export default function SapDiagram({ on }: { on: boolean }) {
  const reduced = useReducedMotion();

  return (
    <figure className="w-full">
      <div className="relative mx-auto aspect-[640/560] w-full max-w-170 [container-type:inline-size] lg:max-w-[min(42.5rem,calc((100svh-170px)*1.143))]">
        {/* Zones */}
        {GROUPS.map((g) => (
          <div
            key={g.id}
            className={`absolute rounded-xl border border-dashed transition-colors duration-500 ${
              on ? "border-brand/35 bg-card/80" : "border-border bg-card/40"
            }`}
            style={{ left: px(g.x), top: py(g.y), width: px(g.w), height: py(g.h) }}
          >
            <span
              className={`label absolute text-[clamp(6px,1.45cqw,9.5px)] text-dim ${
                g.id === "onprem" ? "bottom-[3%] left-[7%]" : "top-[6%] left-[2.5%]"
              }`}
            >
              {g.label}
            </span>
          </div>
        ))}

        {/* Links */}
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <style>{`@keyframes sd-flow { to { stroke-dashoffset: -14; } }`}</style>
          {LINKS.map((l, i) => {
            const s = STROKE[l.type];
            return (
              <g key={l.id}>
                {/* faint route, always visible */}
                <path d={l.d} fill="none" stroke="var(--border)" strokeWidth={1.5} strokeDasharray="2 5" />
                {/* lit route */}
                <path
                  d={l.d}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={1.6}
                  strokeDasharray={s.dash}
                  style={{
                    opacity: on ? 1 : 0,
                    transition: reduced ? "none" : `opacity 500ms ease ${on ? i * 70 : 0}ms`,
                    animation:
                      on && !reduced && l.type === "integration" ? "sd-flow 900ms linear infinite" : "none",
                  }}
                />
                {/* a pulse travelling the route */}
                {on && !reduced && (
                  <circle r={3.5} fill={s.color}>
                    <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} begin={`${i * 0.25}s`} repeatCount="indefinite" path={l.d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Labels on the lines */}
        {LINKS.map((l, i) => (
          <span
            key={l.id}
            className="absolute z-10 -translate-1/2 rounded-md bg-primary px-[0.9cqw] py-[0.35cqw] font-mono text-[clamp(6px,1.5cqw,10px)] whitespace-nowrap text-primary-foreground shadow-sm"
            style={{
              left: px(l.lx),
              top: py(l.ly),
              opacity: on ? 1 : 0,
              transform: `translate(-50%, -50%) scale(${on ? 1 : 0.9})`,
              transition: reduced ? "none" : `opacity 400ms ease ${on ? 250 + i * 70 : 0}ms, transform 400ms ease ${on ? 250 + i * 70 : 0}ms`,
            }}
          >
            {l.label}
          </span>
        ))}

        {/* Systems */}
        {NODES.map((n, i) => {
          const size = n.size ?? 58;
          return (
            <div
              key={n.id}
              className={`absolute z-20 flex flex-col items-center justify-center gap-[0.4cqw] rounded-[1.8cqw] border bg-white p-[0.8cqw] ${
                on ? "border-brand/50 shadow-md" : "border-border shadow-sm"
              }`}
              style={{
                left: px(n.x),
                top: py(n.y),
                width: px(size),
                aspectRatio: "1",
                opacity: on ? 1 : 0.45,
                transform: "translate(-50%, -50%)",
                transition: reduced ? "none" : `opacity 500ms ease ${on ? i * 50 : 0}ms`,
              }}
            >
              {n.icon ? (
                <Image src={n.icon} alt="" width={64} height={64} className="h-[62%] w-auto object-contain" />
              ) : (
                <Sparkles aria-hidden className="h-[45%] w-auto text-[#0064d9]" />
              )}
              <span className="text-center font-mono text-[clamp(5px,1.35cqw,9px)] leading-none font-semibold text-zinc-700">
                {n.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {(
          [
            ["integration", "Integration"],
            ["migration", "Migration"],
            ["development", "Development"],
          ] as const
        ).map(([type, name]) => (
          <span key={type} className="label inline-flex items-center gap-2 text-[10px] text-dim">
            <svg width="26" height="6" aria-hidden>
              <path d="M1 3 H25" stroke={STROKE[type].color} strokeWidth="1.6" strokeDasharray={STROKE[type].dash} />
            </svg>
            {name}
          </span>
        ))}
        <span className="sr-only">
          PI/PO sends IDocs to SAP ECC and migrates to CPI. SAP ECC migrates to S/4HANA. S/4HANA connects to CPI
          through events and APIs, to CAP side-by-side, to Fiori through OData, and to Business AI through Joule.
          Classic ABAP and ABAP Cloud with RAP extend S/4HANA.
        </span>
      </figcaption>
    </figure>
  );
}
