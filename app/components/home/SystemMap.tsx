"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { KeyRound, Monitor, Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import { useEdition } from "@/lib/edition-store";
import { EDITIONS, type Edition } from "@/lib/editions";
import { cn } from "@/lib/utils";
import Choice from "../Choice";
import { HYBRID, MAPS, NARROW, OAUTH, ON_BTP, TOOLS, TOOL_IDS, WIDE, route, type Layout, type Tool, type ToolId } from "./system-map";

/** What you can point at: a tool, or the key on the BTP box. */
type Spot = ToolId | "oauth";

const OPTIONS = EDITIONS.map((e) => [e.id, e.name] as const);
/** What a first-time visitor sees (chosen by Ariff). */
const DEFAULT: Edition = "private-cloud";

/**
 * What works in each edition, and who runs it. Choose another one and the map turns into it: with RISE the
 * frame of what SAP runs grows over the ERP, with GROW the older tools leave. On-premise starts without BTP,
 * because it isn't part of it: you add it, and get what people call hybrid. Switched on with the SAP
 * letters, the signal starts at the ERP and each system lights up when it arrives.
 */
export default function SystemMap({ on }: { on: boolean }) {
  const [chosen, setEdition] = useEdition();
  const edition = chosen ?? DEFAULT;
  const [at, setAt] = useState<Spot | null>(null);
  const [added, setAdded] = useState(false);
  const btp = edition !== "on-premise" || added;
  const hybrid = edition === "on-premise" && added;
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
        <span key={edition + btp} className="system-in">
          {hybrid ? (
            <>
              <span className="font-medium text-foreground">Hybrid:</span> {HYBRID}
            </>
          ) : (
            EDITIONS.find((e) => e.id === edition)!.text
          )}{" "}
          <NextLink href="/guides/sap-basics/deployments#which-tool-works-where" className="whitespace-nowrap text-brand underline-offset-4 hover:underline">
            Which tool works where
          </NextLink>
        </span>
      </p>
      <Drawing layout={WIDE} {...{ edition, btp, at }} onAt={setAt} onBtp={setAdded} className="max-w-[640px] max-sm:hidden" />
      <Drawing layout={NARROW} {...{ edition, btp, at }} onAt={setAt} onBtp={setAdded} className="sm:hidden" />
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

/** SAP's own symbols, as they are. Some files have wide empty margins: only the part with the drawing is shown. */
const DRAWN: Record<string, { size: [number, number]; middle: [number, number]; side: number }> = {
  "/icon/s4hana.png": { size: [1000, 745], middle: [500, 372], side: 1040 },
  "/icon/fiori.png": { size: [286, 286], middle: [143, 139], side: 244 },
  "/icon/rap.png": { size: [265, 196], middle: [131, 94], side: 272 },
  "/icon/abap.png": { size: [550, 400], middle: [273, 188], side: 460 },
  "/icon/pipo.png": { size: [776, 744], middle: [446, 492], side: 550 },
  "/icon/cpi.png": { size: [225, 225], middle: [112, 110], side: 220 },
  "/icon/cap.png": { size: [200, 200], middle: [101, 96], side: 212 },
};

function Logo({ src }: { src: string }) {
  const { size, middle, side } = DRAWN[src];
  const share = (n: number) => `${(n / side) * 100}%`;
  return (
    <span className="relative block size-full overflow-hidden">
      <Image src={src} alt="" width={size[0]} height={size[1]} sizes={`${Math.ceil((44 * size[0]) / side)}px`} className="absolute h-auto max-w-none" style={{ width: share(size[0]), left: share(side / 2 - middle[0]), top: share(side / 2 - middle[1]) }} />
    </span>
  );
}

function ToolIcon({ icon }: { icon: Tool["icon"] }) {
  const drawn = ICONS[icon as keyof typeof ICONS];
  if (!drawn) return <Logo src={icon} />;
  const [Icon, color] = drawn;
  return <Icon aria-hidden className={cn("size-[68%]", color)} />;
}

/** Tools whose line has its word on another tool's line. */
const SHARED: Partial<Record<Spot, ToolId>> = { gui: "fiori", abap: "rap", keyuser: "rap" };

type DrawingProps = { layout: Layout; edition: Edition; btp: boolean; at: Spot | null; onAt: (s: Spot | null) => void; onBtp: (on: boolean) => void; className?: string };

function Drawing({ layout, edition, btp, at, onAt, onBtp, className }: DrawingProps) {
  const [w, h] = layout.size;
  const { sap, tools: all } = layout.editions[edition];
  const tools = btp ? all : (Object.fromEntries(Object.entries(all).filter(([id]) => !ON_BTP.includes(id as ToolId))) as typeof all);
  const place = ([x, y]: [number, number]): CSSProperties => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const fill = ([x, y, bw, bh]: [number, number, number, number]): CSSProperties => ({ ...place([x, y]), width: `${(bw / w) * 100}%`, height: `${(bh / h) * 100}%` });
  const lines = TOOL_IDS.flatMap((id) => (tools[id]?.line ? [{ id, tone: TOOLS[id].tone, line: tools[id].line }] : []));
  const mine = (id: ToolId) => at === id || at === "erp" || (at === "oauth" && ON_BTP.includes(id)) || undefined;

  return (
    <div className={cn("relative w-full", className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="system-sap" data-gone={!btp || undefined} style={fill(sap)}>
        <span className="absolute top-1 right-3">Run by SAP</span>
      </div>
      <div className="system-zone" style={fill(layout.btp)}>
        {btp && <span className="system-name">SAP BTP</span>}
        {/* The same button in both states, so the keyboard keeps its place. */}
        {edition === "on-premise" && (
          <button type="button" onClick={() => (onAt(null), onBtp(!btp))} className={btp ? "system-take" : "system-add"}>
            {btp ? (
              "Remove"
            ) : (
              <>
                <Plus aria-hidden className="size-3.5" />
                Add SAP BTP
              </>
            )}
          </button>
        )}
        {!btp && <span className="system-in system-aside">Not part of on-premise. It&apos;s bought separately.</span>}
        {btp && (
          <NextLink href={OAUTH.href} aria-label={`OAuth. ${OAUTH.text}`} onPointerEnter={(e) => e.pointerType === "mouse" && onAt("oauth")} onFocus={() => onAt("oauth")} onBlur={() => onAt(null)} className="system-key">
            <KeyRound aria-hidden className="size-3.5" />
            OAuth
          </NextLink>
        )}
      </div>
      <div className="system-zone" style={fill(layout.erp)}>
        <span key={edition} className="system-in absolute bottom-2 left-3">
          {MAPS[edition].erp}
        </span>
      </div>

      {/* A new edition draws its lines again, when the boxes have arrived. */}
      <svg key={edition} viewBox={`0 0 ${w} ${h}`} aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        {/* Half a pixel: a line of 1px then fills one pixel instead of two halves. */}
        {lines.map(({ id, tone, line }, i) => (
          <g key={id} transform="translate(0.5 0.5)" data-tone={tone} data-mine={mine(id)} className="system-link" style={{ "--i": i, "--d": `${90 + i * 60}ms`, "--slow": `${3.2 + ((i * 7) % 5) * 0.55}s`, "--wait": `${1.4 + ((i * 5) % 7) * 0.45}s` } as CSSProperties}>
            {["system-line", "system-lit", "system-packet"].map((c) => (
              <path key={c} d={route(line)} pathLength={100} className={c} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        ))}
      </svg>
      {TOOL_IDS.map(
        (id, i) =>
          tools[id]?.label && (
            <span key={edition + id} aria-hidden className="system-spot z-3" style={place(tools[id].label)}>
              <span data-mine={mine(id) || (at && SHARED[at] === id) || undefined} className="system-label" style={{ "--i": i } as CSSProperties}>
                {TOOLS[id].job}
              </span>
            </span>
          ),
      )}
      {btp && (
        <span key={MAPS[edition].gate} aria-hidden className="system-spot z-3" style={place(layout.gate)}>
          <span data-mine={(at && ["erp", "oauth", ...ON_BTP].includes(at)) || undefined} data-gate className="system-label" style={{ "--i": 0 } as CSSProperties}>
            {MAPS[edition].gate}
          </span>
        </span>
      )}
      {btp && edition === "on-premise" && (
        <span aria-hidden className="system-spot z-3" style={place(layout.hybrid)}>
          <span data-mine data-hybrid className="system-label" style={{ "--i": 0 } as CSSProperties}>
            Hybrid
          </span>
        </span>
      )}

      {TOOL_IDS.map((id, i) => {
        const tool = { ...TOOLS[id], ...TOOLS[id].in?.[edition] } as Tool & { sub?: string };
        // A tool that isn't there fades where it stood.
        const spot = tools[id] ?? layout.editions[DEFAULT].tools[id]!;
        return (
          <span key={id} className="system-spot z-2" style={place(spot.at)}>
            <NextLink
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
              style={{ "--d": id === "erp" ? "30ms" : `${260 + i * 50}ms` } as CSSProperties}
            >
              <span className="system-icon">
                <ToolIcon icon={tool.icon} />
              </span>
              <span className="leading-tight">
                {tool.name}
                {tool.sub && <span className="system-in block text-[12px] font-normal text-muted-foreground">{tool.sub}</span>}
              </span>
            </NextLink>
          </span>
        );
      })}
    </div>
  );
}
