"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { KeyRound, Monitor, SlidersHorizontal, Sparkles } from "lucide-react";
import { useEdition } from "@/lib/edition-store";
import { EDITIONS, type Edition } from "@/lib/editions";
import { cn } from "@/lib/utils";
import Choice from "../Choice";
import { MAPS, NARROW, OAUTH, TOOLS, TOOL_IDS, WIDE, route, type Layout, type Tool, type ToolId } from "./system-map";

/** What you can point at: a tool, or the key on the BTP box. */
type Spot = ToolId | "oauth";
const ON_BTP: ToolId[] = ["cpi", "cap", "ai"];

const OPTIONS = EDITIONS.map((e) => [e.id, e.name] as const);
/** What a first-time visitor sees (chosen by Ariff). */
const DEFAULT: Edition = "private-cloud";

/**
 * What works in each edition, and who runs it. Choose another one and the map turns into it: with RISE the
 * frame of what SAP runs grows over the ERP, with GROW the older tools leave. Switched on with the SAP
 * letters, the signal starts at the ERP and each system lights up when it arrives.
 */
export default function SystemMap({ on }: { on: boolean }) {
  const [chosen, setEdition] = useEdition();
  const edition = chosen ?? DEFAULT;
  const [at, setAt] = useState<Spot | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const tool = at === "oauth" ? OAUTH : at && { ...TOOLS[at], ...TOOLS[at].in?.[edition] };
  return (
    <div ref={box} className="system-map" data-on={on || undefined} data-at={at ?? undefined} data-paused={!seen || undefined} onPointerLeave={() => setAt(null)}>
      <Choice label="Which S/4HANA" options={OPTIONS} value={edition} onChange={(v) => (setAt(null), setEdition(v))} />
      <p aria-live="polite" className="mt-3 mb-6 min-h-[5.7rem] max-w-[38rem] text-[15px] leading-normal text-pretty text-muted-foreground sm:min-h-12">
        <span key={edition} className="system-in">
          {EDITIONS.find((e) => e.id === edition)!.text}{" "}
          <NextLink href="/guides/sap-basics/deployments#which-tool-works-where" className="whitespace-nowrap text-brand underline-offset-4 hover:underline">
            Which tool works where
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
        {!tool && edition !== "public-cloud" && " A dashed box is the older tool for a job."}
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

/** Tools whose line has its word on another tool's line. */
const SHARED: Partial<Record<Spot, ToolId>> = { gui: "fiori", abap: "rap", keyuser: "rap" };

type DrawingProps = { layout: Layout; edition: Edition; at: Spot | null; onAt: (s: Spot | null) => void; className?: string };

function Drawing({ layout, edition, at, onAt, className }: DrawingProps) {
  const [w, h] = layout.size;
  const { sap, tools } = layout.editions[edition];
  const place = ([x, y]: [number, number]): CSSProperties => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const fill = ([x, y, bw, bh]: [number, number, number, number]): CSSProperties => ({ ...place([x, y]), width: `${(bw / w) * 100}%`, height: `${(bh / h) * 100}%` });
  const lines = TOOL_IDS.flatMap((id) => (tools[id]?.line ? [{ id, tone: TOOLS[id].tone, line: tools[id].line }] : []));
  const mine = (id: ToolId) => at === id || at === "erp" || (at === "oauth" && ON_BTP.includes(id)) || undefined;

  return (
    <div className={cn("relative w-full", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="system-sap" style={fill(sap)}>
        <span className="absolute top-1 right-3">Run by SAP</span>
      </div>
      <div className="system-zone" style={fill(layout.btp)}>
        <span className="absolute top-1.5 left-3">SAP BTP</span>
        <NextLink href={OAUTH.href} aria-label={`OAuth. ${OAUTH.text}`} onPointerEnter={(e) => e.pointerType === "mouse" && onAt("oauth")} onFocus={() => onAt("oauth")} onBlur={() => onAt(null)} className="system-key">
          <KeyRound aria-hidden className="size-3.5" />
          OAuth
        </NextLink>
      </div>
      <div className="system-zone" style={fill(layout.erp)}>
        <span key={edition} className="system-in absolute bottom-2 left-3">
          {MAPS[edition].erp}
        </span>
      </div>

      {/* A new edition draws its lines again, when the boxes have arrived. */}
      <svg key={edition} viewBox={`0 0 ${w} ${h}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
        {lines.map(({ id, tone, line }, i) => (
          <g key={id} data-tone={tone} data-mine={mine(id)} className="system-link" style={{ "--i": i, "--d": `${90 + i * 60}ms`, "--slow": `${3.2 + ((i * 7) % 5) * 0.55}s`, "--wait": `${1.4 + ((i * 5) % 7) * 0.45}s` } as CSSProperties}>
            {["system-line", "system-lit", "system-packet"].map((c) => (
              <path key={c} d={route(line)} pathLength={100} className={c} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        ))}
      </svg>
      {TOOL_IDS.map(
        (id, i) =>
          tools[id]?.label && (
            <span key={edition + id} aria-hidden data-mine={mine(id) || (at && SHARED[at] === id) || undefined} className="system-label" style={{ ...place(tools[id].label), "--i": i } as CSSProperties}>
              {TOOLS[id].job}
            </span>
          ),
      )}
      <span key={MAPS[edition].gate} aria-hidden data-mine={(at && ["erp", "oauth", ...ON_BTP].includes(at)) || undefined} data-gate className="system-label" style={{ ...place(layout.gate), "--i": 0 } as CSSProperties}>
        {MAPS[edition].gate}
      </span>

      {TOOL_IDS.map((id, i) => {
        const tool = { ...TOOLS[id], ...TOOLS[id].in?.[edition] } as Tool & { sub?: string };
        // A tool that isn't there fades where it stood.
        const spot = tools[id] ?? layout.editions[DEFAULT].tools[id]!;
        return (
          <NextLink
            key={id}
            href={tool.href}
            aria-label={`${tool.name}. ${tool.text}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && onAt(id)}
            onFocus={() => onAt(id)}
            onBlur={() => onAt(null)}
            data-near={mine(id) || id === "erp" || undefined}
            data-main={id === "erp" || undefined}
            data-old={tool.old}
            data-tone={tool.tone}
            data-gone={!tools[id] || undefined}
            className="system-node"
            style={{ ...place(spot.at), "--d": id === "erp" ? "30ms" : `${260 + i * 50}ms` } as CSSProperties}
          >
            <span className="system-icon">
              <ToolIcon icon={tool.icon} />
            </span>
            <span className="leading-tight">
              {tool.name}
              {tool.sub && <span className="system-in block text-[12px] font-normal text-muted-foreground">{tool.sub}</span>}
            </span>
          </NextLink>
        );
      })}
    </div>
  );
}
