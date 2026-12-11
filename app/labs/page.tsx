import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import Link from "next/link";
import Panel from "../components/home/Panel";
import BtpLabPreview from "../components/home/BtpLabPreview";

export const metadata: Metadata = pageMetadata({
  title: "Labs",
  description:
    "Interactive SAP models you can break on purpose, starting with a BTP landscape.",
  path: "/labs",
});

const LABS = [
  {
    slug: "btp-landscape",
    title: "Break a BTP landscape",
    text: "Global account, subaccount, space, destination and the S/4HANA behind them. Remove one piece and see what stops working.",
    preview: <BtpLabPreview />,
  },
];

export default function LabsPage() {
  return (
    <main className="pt-24">
      <Section
        id="labs"
        eyebrow="Labs"
        title="Break it on purpose."
        intro="Each lab is a working model of one part of SAP. You run it, break one piece, and learn what you would check on a real system. The first one is about BTP."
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
