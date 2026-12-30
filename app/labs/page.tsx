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
    title: "Break a BTP landscape",
    text: "Global account, subaccount, space, destination and the S/4HANA behind them. Drop one gate and see where the request stops.",
    size: [1800, 840],
  },
  {
    slug: "iflow",
    title: "Break an iFlow",
    text: "Three orders ride through an integration flow like parcels on a belt. Break a station and compare what monitoring says with what arrived.",
    size: [1800, 840],
  },
];

export default function LabsPage() {
  return (
    <main>
      <Section
        h1
        id="labs"
        title="Break it on purpose."
        intro="Each lab is a working model of one part of SAP. You run it, break one piece, and learn what you would check on a real system."
      >
        <ul className="grid gap-x-5 gap-y-14 lg:grid-cols-2">
          {LABS.map((l) => (
            <li key={l.slug}>
              <Link href={`/labs/${l.slug}`} className="group block rounded-[16px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                <span className="surface grid aspect-[16/10] place-items-center overflow-hidden px-4 transition-colors duration-(--dur-base) group-hover:bg-accent">
                  <Image src={`/labs/${l.slug}.webp`} alt="" aria-hidden width={l.size[0]} height={l.size[1]} sizes="(min-width: 1024px) 550px, 100vw" className="h-auto w-full" />
                </span>
                <h2 className="mt-4 text-[15px]">{l.title}</h2>
                <span className="mt-1 block max-w-md text-[14.5px] leading-normal text-pretty text-muted-foreground">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
