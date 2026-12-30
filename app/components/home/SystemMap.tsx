"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { LINKS, NARROW, NODES, WIDE, route, type Layout, type NodeId } from "./system-map";

const FIRST = 90;
const HOP = 260;

/**
 * SAP's systems and what travels between them. Switched on, the signal starts at S/4HANA and each
 * system lights up when it arrives. Point at a system: its own lines stay, the rest steps back.
 */
export default function SystemMap({ on }: { on: boolean }) {
  const [at, setAt] = useState<NodeId | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const node = NODES.find((n) => n.id === at);
  return (
    <div ref={box} className="system-map" data-on={on || undefined} data-at={at ?? undefined} data-paused={!seen || undefined} onPointerLeave={() => setAt(null)}>
      <Drawing layout={WIDE} at={at} onAt={setAt} className="max-sm:hidden" />
      <Drawing layout={NARROW} at={at} onAt={setAt} className="sm:hidden" />
      <p aria-hidden className="mt-5 min-h-11 text-[14px] leading-normal text-muted-foreground sm:min-h-6">
        {node ? (
          <>
            <span className="font-medium text-foreground">{node.name}</span> {node.text}
          </>
        ) : on ? (
          <>
            <span className="pointer-coarse:hidden">Point at a system to see what it talks to.</span>
            <span className="pointer-fine:hidden">Tap a system to open its lessons.</span>
          </>
        ) : (
          "Press the letters to switch it on."
        )}
      </p>
    </div>
  );
}

function Drawing({ layout, at, onAt, className }: { layout: Layout; at: NodeId | null; onAt: (id: NodeId | null) => void; className?: string }) {
  const [w, h] = layout.size;
  const place = ([x, y]: [number, number]): CSSProperties => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const near = (id: NodeId) => at === id || LINKS.some((l) => (l.from === at && l.to === id) || (l.to === at && l.from === id));

  return (
    <div className={cn("relative w-full", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      {layout.zones.map(({ name, low, box: [x, y, zw, zh] }) => (
        <div key={name} className="absolute rounded-[14px] border border-border bg-surface/75" style={{ ...place([x, y]), width: `${(zw / w) * 100}%`, height: `${(zh / h) * 100}%` }}>
          <span className={cn("absolute left-3 text-[12px] text-dim", low ? "bottom-2" : "top-2")}>{name}</span>
        </div>
      ))}

      <svg viewBox={`0 0 ${w} ${h}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
        {LINKS.map((l, i) => {
          const d = route(layout.routes[i].points);
          const mine = l.from === at || l.to === at;
          // A line has the colour of the system it leads to, or of the one it moves to.
          const tone = NODES.find((n) => n.id === l.to)!.tone;
          return (
            <g key={l.from + l.to} data-tone={tone} data-mine={mine || undefined} className="system-link" style={{ "--d": `${FIRST + (l.step - 1) * HOP + (i % 3) * 40}ms`, "--slow": `${3.2 + ((i * 7) % 5) * 0.55}s`, "--wait": `${1.4 + ((i * 5) % 7) * 0.45}s` } as CSSProperties}>
              <path d={d} className="system-line" strokeDasharray={l.moves ? "3 4" : undefined} vectorEffect="non-scaling-stroke" />
              <path d={d} pathLength={100} className="system-lit" vectorEffect="non-scaling-stroke" />
              <path d={d} pathLength={100} className="system-packet" vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
      </svg>

      {LINKS.map((l, i) => (
        <span key={l.from + l.to} aria-hidden data-mine={l.from === at || l.to === at || undefined} className="system-label" style={place(layout.routes[i].label)}>
          {l.carries}
        </span>
      ))}

      {NODES.map((n) => {
        const step = n.id === "s4" ? 0 : LINKS.find((l) => (l.from === n.id || l.to === n.id) && l.step === 1) ? 1 : 2;
        return (
          <NextLink
            key={n.id}
            href={n.href}
            aria-label={`${n.name}. ${n.text}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && onAt(n.id)}
            onFocus={() => onAt(n.id)}
            onBlur={() => onAt(null)}
            data-near={near(n.id) || undefined}
            data-main={n.id === "s4" || undefined}
            data-tone={n.tone}
            className="system-node"
            style={{ ...place(layout.at[n.id]), "--d": `${FIRST - 60 + step * HOP}ms` } as CSSProperties}
          >
            <span className="system-icon">
              {n.icon ? <Image src={n.icon} alt="" width={64} height={64} className="max-h-full w-auto object-contain" /> : <Sparkles aria-hidden className="size-[70%] text-[#b36b00]" />}
            </span>
            {n.name}
          </NextLink>
        );
      })}
    </div>
  );
}
