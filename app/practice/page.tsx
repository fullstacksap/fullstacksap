import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Section from "../components/Section";
import Panel from "../components/home/Panel";
import ActivityGrid from "../components/practice/ActivityGrid";
import ChallengeList from "../components/practice/ChallengeList";
import Today from "../components/practice/Today";
import { quietButton } from "../components/practice/bits";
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
    <main className="pt-24">
      <JsonLd
        data={{
          "@type": "ItemList",
          name: "SAP coding challenges",
          itemListElement: challenges.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: absoluteUrl(`/practice/${c.slug}`) })),
        }}
      />
      <Section h1
        id="practice"
        eyebrow={`Practice · ${challenges.length} challenges`}
        title="Write ABAP. Run it here."
        intro="Small jobs from HomeCrew's daily business. You write the code, real tests check it, and all of it runs in your browser. You need no SAP system and no account."
        action={
          <Link href="/practice/playground" className={quietButton}>
            Open the playground →
          </Link>
        }
      >
        <div className="mb-12 grid gap-4 md:grid-cols-2">
          <Panel caption="Today" meta="new at midnight">
            <div className="p-5">
              <Today challenges={challenges} />
            </div>
          </Panel>
          <Panel caption="You" meta="saved in this browser">
            <div className="p-5">
              <ActivityGrid />
            </div>
          </Panel>
        </div>
        <ChallengeList challenges={challenges} />
        <p className="mt-8 max-w-2xl text-[14.5px] leading-relaxed text-dim">
          ABAP runs through{" "}
          <a href="https://github.com/abaplint/transpiler" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
            abaplint&apos;s open-source transpiler
          </a>
          , which turns it into JavaScript. Most of the language works. A few statements that need a real SAP system don&apos;t.
        </p>
      </Section>
    </main>
  );
}
