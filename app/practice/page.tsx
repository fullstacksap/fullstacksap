import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import { CalendarCheck, Flame } from "lucide-react";
import Panel from "../components/Panel";
import Section from "../components/Section";
import ActivityGrid from "../components/practice/ActivityGrid";
import ChallengeList from "../components/practice/ChallengeList";
import { quietButton } from "../components/practice/bits";
import Today from "../components/practice/Today";
import { getChallenges, toMeta } from "@/lib/practice";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ABAP exercises that run in your browser",
  description: "Free SAP coding challenges in ABAP, OData and XPath. Write the code, press Run, and real tests tell you if it works. No SAP system, no sign-up.",
  path: "/practice",
  ownImage: true,
});

export default function PracticePage() {
  const challenges = getChallenges().map(toMeta);
  return (
    <main>
      <JsonLd
        data={{
          "@type": "ItemList",
          name: "SAP coding challenges",
          itemListElement: challenges.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: absoluteUrl(`/practice/${c.slug}`) })),
        }}
      />
      <Section
        h1
        id="practice"
        eyebrow={`${challenges.length} challenges in ABAP, OData and XPath`}
        title="Write ABAP. Run it here."
        intro="Small jobs from HomeCrew's daily business. You write the code, real tests check it, and all of it runs in your browser. You need no SAP system and no account."
        action={
          <Link href="/practice/playground" className={quietButton}>
            Open the playground
          </Link>
        }
      >
        <div className="mb-4 grid gap-4 md:grid-cols-2">
          <Panel title="Today" meta="New at midnight" icon={<CalendarCheck />} tone="blue">
            <div className="flex flex-1 flex-col p-5">
              <Today challenges={challenges} />
            </div>
          </Panel>
          <Panel title="You" meta="Saved in this browser" icon={<Flame />} tone="amber">
            <div className="p-5">
              <ActivityGrid />
            </div>
          </Panel>
        </div>
        <ChallengeList challenges={challenges} />
        <p className="mt-14 max-w-xl text-[13px] leading-relaxed text-dim">
          ABAP runs through{" "}
          <a href="https://github.com/abaplint/transpiler" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
            abaplint&apos;s open-source transpiler
          </a>
          , which turns it into JavaScript. Most of the language works. A few statements that need a real SAP system don&apos;t.
        </p>
      </Section>
    </main>
  );
}
