import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import Link from "next/link";
import Panel from "../components/home/Panel";
import BtpLabPreview from "../components/home/BtpLabPreview";
import IflowLabPreview from "../components/labs/IflowLabPreview";

export const metadata: Metadata = pageMetadata({
  title: "Labs",
  description:
    "Interactive SAP models you can break on purpose, from a BTP landscape to an integration flow.",
  path: "/labs",
});

const LABS = [
  {
    slug: "btp-landscape",
    title: "Break a BTP landscape",
    text: "Global account, subaccount, space, destination and the S/4HANA behind them. Remove one piece and see what stops working.",
    preview: <BtpLabPreview />,
  },
  {
    slug: "iflow",
    title: "Break an iFlow",
    text: "Three orders ride through an integration flow like parcels on a belt. Break a station and compare what monitoring says with what arrived.",
    preview: <IflowLabPreview />,
  },
];

export default function LabsPage() {
  return (
    <main className="pt-24">
      <Section h1
        id="labs"
        eyebrow="Labs"
        title="Break it on purpose."
        intro="Each lab is a working model of one part of SAP. You run it, break one piece, and learn what you would check on a real system."
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {LABS.map((l) => (
            <li key={l.slug}>
              <Link href={`/labs/${l.slug}`} className="block h-full rounded-xl transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                <Panel caption={`fullstacksap.com/labs/${l.slug}`}>
                  <div className="border-b border-border p-5">
                    <p className="mb-1 font-mono text-[16px] font-bold">{l.title}</p>
                    <p className="text-[14.5px] text-muted-foreground">{l.text}</p>
                  </div>
                  {l.preview}
                </Panel>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
