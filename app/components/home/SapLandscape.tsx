"use client";

import { createRef, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";

type NodeId = "ecc" | "s4" | "pipo" | "btp" | "cpi" | "cap" | "fiori";

type SapNode = {
  id: NodeId;
  name: string;
  icon: string;
  /** What this piece is, in one or two plain sentences. */
  about: string;
  /** What travels on the line between this node and BTP. */
  link?: string;
};

const NODES: Record<NodeId, SapNode> = {
  ecc: {
    id: "ecc",
    name: "SAP ECC",
    icon: "/icon/ecc.png",
    about:
      "The previous ERP generation. Many companies still run it. It talks to other systems mostly through IDocs and RFCs.",
    link: "IDoc and RFC, through the Cloud Connector",
  },
  s4: {
    id: "s4",
    name: "S/4HANA",
    icon: "/icon/s4hana.png",
    about:
      "The current ERP. It exposes OData APIs and business events. Custom code is ABAP, ideally ABAP Cloud with RAP.",
    link: "OData APIs and business events",
  },
  pipo: {
    id: "pipo",
    name: "PI/PO",
    icon: "/icon/pipo.png",
    about:
      "On-premise integration middleware. Many landscapes are moving its interfaces to SAP Integration Suite.",
    link: "Interfaces being migrated to Integration Suite",
  },
  btp: {
    id: "btp",
    name: "SAP BTP",
    icon: "/icon/btp.png",
    about:
      "SAP's cloud platform, now part of SAP Business AI Platform. Integrations, apps and AI run here, next to the ERP instead of inside it.",
  },
  cpi: {
    id: "cpi",
    name: "Integration Suite",
    icon: "/icon/cpi.png",
    about:
      "Cloud Integration (CPI) runs iFlows that move, map and route messages between SAP and non-SAP systems.",
    link: "iFlows",
  },
  cap: {
    id: "cap",
    name: "CAP",
    icon: "/icon/cap.png",
    about:
      "The Cloud Application Programming Model. Node.js or Java services on BTP that extend the ERP side-by-side.",
    link: "Side-by-side apps",
  },
  fiori: {
    id: "fiori",
    name: "Fiori / UI5",
    icon: "/icon/fiori.png",
    about: "SAP's UX and its UI framework: the screens people click, fed by OData from S/4HANA or CAP.",
    link: "User interfaces",
  },
};

const LEFT: NodeId[] = ["ecc", "s4", "pipo"];
const RIGHT: NodeId[] = ["cpi", "cap", "fiori"];

function Node({
  node,
  nodeRef,
  active,
  onSelect,
  hub,
}: {
  node: SapNode;
  nodeRef: RefObject<HTMLButtonElement | null>;
  active: boolean;
  onSelect: (id: NodeId) => void;
  hub?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        ref={nodeRef}
        type="button"
        aria-pressed={active}
        aria-label={node.name}
        onClick={() => onSelect(node.id)}
        onMouseEnter={() => onSelect(node.id)}
        onFocus={() => onSelect(node.id)}
        className={`relative z-10 grid place-items-center rounded-2xl border bg-white p-2.5 shadow-sm transition-[transform,border-color] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
          hub ? "size-20 md:size-24" : "size-14 md:size-16"
        } ${active ? "scale-105 border-brand" : "border-border"}`}
      >
        <Image src={node.icon} alt="" width={96} height={96} className="size-full object-contain" />
      </button>
      <span className={`label text-center text-[10px] ${active ? "text-foreground" : "text-dim"}`}>{node.name}</span>
    </div>
  );
}

/**
 * How the main SAP pieces connect, Stripe-style: ERP side on the left, BTP as
 * the hub, cloud services on the right. Hover or tap a node to see what it is
 * and what travels on its line.
 */
export default function SapLandscape() {
  const reduced = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  // One stable ref per node, created once (kept in state so render never reads a ref).
  const [refs] = useState<Record<NodeId, RefObject<HTMLButtonElement | null>>>(() => ({
    ecc: createRef(),
    s4: createRef(),
    pipo: createRef(),
    btp: createRef(),
    cpi: createRef(),
    cap: createRef(),
    fiori: createRef(),
  }));
  const [active, setActive] = useState<NodeId>("btp");
  const current = NODES[active];

  const beam = (id: NodeId, side: "left" | "right", i: number) => {
    const lit = active === id || active === "btp";
    return (
      <AnimatedBeam
        key={id}
        containerRef={container}
        fromRef={side === "left" ? refs[id] : refs.btp}
        toRef={side === "left" ? refs.btp : refs[id]}
        curvature={(i - 1) * -40}
        duration={4}
        delay={i * 0.6}
        pathColor="var(--foreground)"
        pathOpacity={lit ? 0.22 : 0.08}
        pathWidth={lit ? 2 : 1.5}
        gradientStartColor="#4c9aff"
        gradientStopColor="#0070f2"
        still={!!reduced || !lit}
      />
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
      <div
        ref={container}
        role="group"
        aria-label="Diagram: SAP ECC, S/4HANA and PI/PO connect to SAP BTP, which runs Integration Suite, CAP apps and Fiori/UI5"
        className="relative flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-10 sm:px-10 md:py-14"
      >
        <div className="flex flex-col gap-8 md:gap-10">
          {LEFT.map((id) => (
            <Node key={id} node={NODES[id]} nodeRef={refs[id]} active={active === id} onSelect={setActive} />
          ))}
        </div>
        <Node node={NODES.btp} nodeRef={refs.btp} active={active === "btp"} onSelect={setActive} hub />
        <div className="flex flex-col gap-8 md:gap-10">
          {RIGHT.map((id) => (
            <Node key={id} node={NODES[id]} nodeRef={refs[id]} active={active === id} onSelect={setActive} />
          ))}
        </div>
        {LEFT.map((id, i) => beam(id, "left", i))}
        {RIGHT.map((id, i) => beam(id, "right", i))}
      </div>

      <div aria-live="polite">
        <p className="label mb-3 text-brand">{current.name}</p>
        <p className="mb-5 text-[17px] leading-relaxed">{current.about}</p>
        {current.link && (
          <p className="text-[15px] text-muted-foreground">
            <span className="label mr-2 text-dim">On the line</span>
            {current.link}
          </p>
        )}
        <p className="label mt-8 text-[10px] text-dim">Hover or tap a node</p>
      </div>
    </div>
  );
}
