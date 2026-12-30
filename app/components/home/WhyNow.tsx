import Link from "next/link";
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
    <ol className="border-t border-border">
      {EVENTS.map((e) => (
        <li key={e.what} className="grid gap-x-6 gap-y-2 border-b border-border py-6 md:grid-cols-[8rem_minmax(0,1fr)_14rem]">
          <p className="font-mono text-[13px] leading-[1.7] text-dim tabular-nums">{e.date}</p>
          <div className="max-w-2xl text-[15px] leading-relaxed text-pretty text-muted-foreground">
            <h3 className="inline text-foreground">{e.what}</h3> {e.meaning}{" "}
            <a href={e.source.href} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-dim transition-colors hover:text-foreground">
              {e.source.label} ↗
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] md:flex-col md:items-end md:pt-0.5">
            {e.paths.filter(isTrackOpen).map((p) => (
              <li key={p}>
                <Link href={`/guides/${p}`} className="text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground">
                  {getTrack(p)?.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
