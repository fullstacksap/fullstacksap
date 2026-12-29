import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";

export const metadata: Metadata = pageMetadata({
  title: "Labs",
  description: "Interactive SAP models you can break on purpose, from a BTP landscape to an integration flow.",
  path: "/labs",
});

const LABS = [
  {
    slug: "btp-landscape",
    tone: "tone-lilac",
    title: "Break a BTP landscape",
    text: "Global account, subaccount, space, destination and the S/4HANA behind them. Drop one gate and see where the request stops.",
    size: [1732, 804],
  },
  {
    slug: "iflow",
    tone: "tone-sky",
    title: "Break an iFlow",
    text: "Three orders ride through an integration flow like parcels on a belt. Break a station and compare what monitoring says with what arrived.",
    size: [1800, 794],
  },
];

export default function LabsPage() {
  return (
    <main className="pt-20">
      <Section
        h1
        id="labs"
        title="Break it on purpose."
        intro="Each lab is a working model of one part of SAP. You run it, break one piece, and learn what you would check on a real system."
      >
        <ul className="grid gap-4">
          {LABS.map((l) => (
            <li key={l.slug}>
              <Link href={`/labs/${l.slug}`} className={`tile ${l.tone} focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none lg:min-h-[430px] lg:flex-row lg:items-center`}>
                <div className="relative z-1 p-7 pb-0 md:p-10 lg:w-[37%] lg:shrink-0 lg:pr-0">
                  <h2 className="text-[clamp(30px,3.6vw,48px)] leading-none font-extrabold">{l.title}</h2>
                  <p className="mt-4 text-[17px] leading-relaxed opacity-90">{l.text}</p>
                  <span className="key mt-6 h-12 px-5 text-[16px] [--key-side:#050a1f] [--key:#0d1637]">Open the lab</span>
                </div>
                <Image src={`/town/lab-${l.slug}.webp`} alt="" aria-hidden width={l.size[0]} height={l.size[1]} sizes="(min-width: 1024px) 760px, 100vw" className="object min-w-0 p-5 lg:w-[63%] lg:p-6" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
