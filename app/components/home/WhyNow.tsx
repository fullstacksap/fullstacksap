import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackTone } from "@/lib/tones";
import { isTrackOpen } from "@/lib/guides";
import { getTrack } from "@/lib/tracks";

/**
 * Dated changes in the SAP world and what each means for what you learn, each
 * with its source. Checked 12 Dec 2026; re-check before changing a date.
 */
const EVENTS: { date: string; what: string; meaning: string; paths: string[]; source: { label: string; href: string } }[] = [
  {
    date: "Aug 2025",
    what: "SAP replaced the 3-tier extensibility model with clean core levels A to D.",
    meaning:
      "Extensions are now rated on upgrade safety. Level A means ABAP Cloud or a side-by-side app, so that is what new projects ask for.",
    paths: ["abap-cloud", "cap"],
    source: { label: "SAP News", href: "https://news.sap.com/2025/08/extend-sap-s4hana-cloud-right-way-clean-clear/" },
  },
  {
    date: "May 2026",
    what: "SAP folded BTP, Business Data Cloud and Business AI into SAP Business AI Platform.",
    meaning:
      "BTP didn't go away: the cockpit and the trial still say BTP. AI now runs on the same platform you deploy CAP apps to.",
    paths: ["business-ai", "btp-admin"],
    source: { label: "SAP News", href: "https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/" },
  },
  {
    date: "31 Dec 2027",
    what: "Mainstream maintenance ends for SAP ECC. Extended maintenance runs to 2030, at extra cost.",
    meaning:
      "Companies still on ECC are moving to S/4HANA now. Their custom code has to be read in classic ABAP, then rebuilt clean core.",
    paths: ["abap-basics", "abap-cloud"],
    source: { label: "SAP News", href: "https://news.sap.com/2020/08/aligned-extended-maintenance-commitments/" },
  },
  {
    date: "31 Dec 2027",
    what: "Mainstream maintenance ends for SAP PI/PO 7.5, with the same optional extension to 2030.",
    meaning:
      "Interfaces are moving to Integration Suite. Someone has to read each old PI/PO mapping and rebuild it as an iFlow.",
    paths: ["integration-suite", "pi-po"],
    source: {
      label: "SAP Learning",
      href: "https://learning.sap.com/courses/sap-process-orchestration-to-sap-integration-suite-migration/understanding-the-rationale-for-a-migration",
    },
  },
];

export default function WhyNow() {
  return (
    <ol className="panel grid lg:grid-cols-2">
      {EVENTS.map((e, i) => (
        <li key={e.what} data-tone={trackTone(e.paths[0])} className={cn("flex flex-col border-border p-5 md:p-6", i > 0 && "border-t", i === 1 && "lg:border-t-0", i % 2 === 1 && "lg:border-l")}>
          <p className="font-mono text-[15px] font-medium tracking-[-0.02em] text-tone tabular-nums">{e.date}</p>
          <h3 className="mt-3 text-[16px] leading-snug text-pretty">{e.what}</h3>
          <p className="mt-2 mb-6 text-[15px] leading-relaxed text-pretty text-muted-foreground">{e.meaning}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {e.paths.filter(isTrackOpen).map((p) => (
              <Link key={p} href={`/guides/${p}`} data-tone={trackTone(p)} className="chip transition-colors hover:bg-tone/22 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none pointer-coarse:h-9">
                {getTrack(p)?.title}
              </Link>
            ))}
            <a href={e.source.href} target="_blank" rel="noopener noreferrer" className="ml-auto text-[13px] whitespace-nowrap text-dim transition-colors hover:text-foreground">
              {e.source.label} ↗
            </a>
          </div>
        </li>
      ))}
    </ol>
  );
}
