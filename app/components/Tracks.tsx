import Link from "next/link";
import { Button } from "@/components/ui/button";
import Section from "./Section";

const mono = "font-mono uppercase tracking-[0.14em]";

type Track = {
  area: string;
  title: string;
  description: string;
  /** Add once the track page exists. Without it the row shows "Soon". */
  href?: string;
};

const TRACKS: Track[] = [
  {
    area: "Development",
    title: "ABAP",
    description:
      "Classic RICEF and object-oriented ABAP, then RAP and CDS on ABAP Cloud.",
  },
  {
    area: "Development",
    title: "CAP",
    description:
      "Build CAP services and take them from cds init to running on BTP.",
  },
  {
    area: "Integration",
    title: "CPI",
    description:
      "iFlows, adapters and mappings, plus the debugging that goes with them.",
  },
  {
    area: "Integration",
    title: "PI/PO",
    description:
      "IDocs, mappings, channels and monitoring, and the path to Integration Suite.",
  },
  {
    area: "Platform",
    title: "BTP",
    description:
      "Subaccounts, services and connectivity: the pieces S/4 extensions sit on.",
  },
  {
    area: "Frontend",
    title: "Fiori and UI5",
    description:
      "Fiori elements, freestyle UI5, and how the apps reach S/4HANA.",
  },
];

export default function Tracks() {
  return (
    <Section
      id="tracks"
      eyebrow="Learning tracks"
      title="Choose your track."
      intro="Tracks open as I finish writing them."
    >
      <ul className="border-t border-border">
        {TRACKS.map((t) => (
          <li
            key={t.title}
            className="grid items-center gap-x-8 gap-y-3 border-b border-border py-5 md:grid-cols-[14rem_minmax(0,1fr)_auto]"
          >
            <div>
              <p className={`mb-1 text-[10px] text-brand ${mono}`}>{t.area}</p>
              <p className={`text-[15px] font-semibold ${mono}`}>{t.title}</p>
            </div>
            <p className="max-w-2xl text-muted-foreground">{t.description}</p>
            {t.href ? (
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={t.href} />}
                className={`h-9 w-fit rounded-none text-[11px] ${mono}`}
              >
                Start track
              </Button>
            ) : (
              <span
                className={`w-fit border border-border px-3 py-2 text-[11px] text-dim ${mono}`}
              >
                Soon
              </span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
