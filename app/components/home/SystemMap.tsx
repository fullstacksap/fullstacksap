"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { Monitor, SlidersHorizontal, Sparkles } from "lucide-react";
import { useEdition } from "@/lib/edition-store";
import { EDITIONS, type Edition } from "@/lib/editions";
import { cn } from "@/lib/utils";
import Choice from "../Choice";
import { MAPS, NARROW, SLOTS, WIDE, route, type Layout, type Slot, type Tool } from "./system-map";

const OPTIONS = EDITIONS.map((e) => [e.id, e.name] as const);
/** What a first-time visitor sees (chosen by Ariff). */
const DEFAULT: Edition = "private-cloud";

/**
 * What a company's SAP looks like: on-premise, with RISE, with GROW. Choose another one and the map turns
 * into it. A job keeps its box, the box moves, and the tool in it changes. Switched on with the SAP
 * letters, the signal starts at the ERP and each system lights up when it arrives.
 */
export default function SystemMap({ on }: { on: boolean }) {
  const [chosen, setEdition] = useEdition();
  const edition = chosen ?? DEFAULT;
  const [at, setAt] = useState<Slot | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const tool = at && MAPS[edition].slots[at]?.tool;
  return (
    <div ref={box} className="system-map" data-on={on || undefined} data-at={at ?? undefined} data-paused={!seen || undefined} onPointerLeave={() => setAt(null)}>
      <Choice label="Which S/4HANA" options={OPTIONS} value={edition} onChange={(v) => (setAt(null), setEdition(v))} />
      <p aria-live="polite" className="mt-3 mb-6 min-h-[5.7rem] max-w-[38rem] text-[15px] leading-normal text-pretty text-muted-foreground sm:min-h-12">
        <span key={edition} className="system-in">
          {EDITIONS.find((e) => e.id === edition)!.text}{" "}
          <NextLink href="/guides/sap-basics/deployments" className="whitespace-nowrap text-brand underline-offset-4 hover:underline">
            Compare all three
          </NextLink>
        </span>
      </p>
      <Drawing layout={WIDE} edition={edition} at={at} onAt={setAt} className="max-sm:hidden" />
      <Drawing layout={NARROW} edition={edition} at={at} onAt={setAt} className="sm:hidden" />
      <p aria-hidden className="mt-4 min-h-11 text-[14px] leading-normal text-muted-foreground sm:min-h-6">
        {tool ? (
          <>
            <span className="font-medium text-foreground">{tool.name}</span> {tool.text}
          </>
        ) : on ? (
          <>
            <span className="pointer-coarse:hidden">Point at a system to see what it does.</span>
            <span className="pointer-fine:hidden">Tap a system to open its lessons.</span>
          </>
        ) : (
          "Press the letters to switch it on."
        )}
      </p>
    </div>
  );
}

const ICONS = { monitor: [Monitor, "text-[#bf2c66]"], sliders: [SlidersHorizontal, "text-[#6a45e0]"], sparkles: [Sparkles, "text-[#b36b00]"] } as const;

function ToolIcon({ icon }: { icon: Tool["icon"] }) {
  const drawn = ICONS[icon as keyof typeof ICONS];
  if (!drawn) return <Image src={icon} alt="" width={64} height={64} className="max-h-full w-auto object-contain" />;
  const [Icon, color] = drawn;
  return <Icon aria-hidden className={cn("size-[68%]", color)} />;
}

type DrawingProps = { layout: Layout; edition: Edition; at: Slot | null; onAt: (s: Slot | null) => void; className?: string };

function Drawing({ layout, edition, at, onAt, className }: DrawingProps) {
  const [w, h] = layout.size;
  const { home, slots } = MAPS[edition];
  const { btp, erpZone, at: places, lines } = layout.places[edition];
  const place = ([x, y]: [number, number]): CSSProperties => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const fill = ([x, y, zw, zh]: [number, number, number, number]): CSSProperties => ({ ...place([x, y]), width: `${(zw / w) * 100}%`, height: `${(zh / h) * 100}%` });
  const drawn = SLOTS.flatMap((slot) => (lines[slot] && slots[slot] ? [{ slot, line: lines[slot], ...slots[slot] }] : []));
  const mine = (slot: Slot) => at === slot || at === "erp" || undefined;

  return (
    <div className={cn("relative w-full", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="system-zone" style={fill(btp ?? layout.places[DEFAULT].btp!)} data-gone={!btp || undefined}>
        <span className="absolute top-2 left-3">SAP BTP</span>
      </div>
      <div className="system-zone" style={fill(erpZone)}>
        <span key={home} className="system-in absolute bottom-2 left-3">
          {home}
        </span>
      </div>

      {/* A new edition draws its lines again, when the boxes have arrived. */}
      <svg key={edition} viewBox={`0 0 ${w} ${h}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
        {drawn.map(({ slot, tool, line }, i) => (
          <g key={slot} data-tone={tool.tone} data-mine={mine(slot)} className="system-link" style={{ "--i": i, "--d": `${90 + i * 60}ms`, "--slow": `${3.2 + ((i * 7) % 5) * 0.55}s`, "--wait": `${1.4 + ((i * 5) % 7) * 0.45}s` } as CSSProperties}>
            {["system-line", "system-lit", "system-packet"].map((c) => (
              <path key={c} d={route(line.points)} pathLength={100} className={c} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        ))}
      </svg>
      {drawn.map(({ slot, job, line }, i) => (
        <span key={edition + slot} aria-hidden data-mine={mine(slot)} className="system-label" style={{ ...place(line.label), "--i": i } as CSSProperties}>
          {job}
        </span>
      ))}

      {SLOTS.map((slot, i) => {
        // An empty slot keeps the last look of the default map while it fades.
        const tool = (slots[slot] ?? MAPS[DEFAULT].slots[slot])!.tool;
        return (
          <NextLink
            key={slot}
            href={tool.href}
            aria-label={`${tool.name}. ${tool.text}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && onAt(slot)}
            onFocus={() => onAt(slot)}
            onBlur={() => onAt(null)}
            data-near={mine(slot) || slot === "erp" || undefined}
            data-main={slot === "erp" || undefined}
            data-tone={tool.tone}
            data-gone={!slots[slot] || undefined}
            className="system-node"
            style={{ ...place(places[slot]), "--d": slot === "erp" ? "30ms" : `${260 + i * 60}ms` } as CSSProperties}
          >
            <span key={tool.name} className="system-tool">
              <span className="system-icon">
                <ToolIcon icon={tool.icon} />
              </span>
              <span className="leading-tight">
                {tool.name}
                {tool.sub && <span className="block text-[12px] font-normal text-muted-foreground">{tool.sub}</span>}
              </span>
            </span>
          </NextLink>
        );
      })}
    </div>
  );
}
