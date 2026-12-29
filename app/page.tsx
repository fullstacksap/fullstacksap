import type { Metadata } from "next";
import Section from "./components/Section";
import Feature from "./components/home/Feature";
import Panel from "./components/home/Panel";
import BtpLabPreview from "./components/home/BtpLabPreview";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";
import CaseFile from "./components/home/CaseFile";
import WhyNow from "./components/home/WhyNow";
import RunAbap from "./components/home/RunAbap";
import TodayBoard, { type DaySet } from "./components/home/TodayBoard";
import JsonLd from "./components/JsonLd";
import { EXAMPLES } from "./components/practice/examples";
import { dayNumber, pickOfTheDay } from "@/lib/day";
import { getCertifications } from "@/lib/certifications";
import { getChallenges, toMeta } from "@/lib/practice";
import { playgroundLink, TCODES, tcodeSlug } from "@/lib/reference";
import { ORGANIZATION, SITE_DESCRIPTION, pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "fullstackSAP: learn SAP and ABAP for free, in your browser",
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

export const revalidate = 3600;

/** Yesterday, today and tomorrow, because the server's day isn't everybody's day. */
function daySets(): DaySet[] {
  const challenges = getChallenges().map(toMeta);
  const questions = getCertifications().flatMap((c) => c.questions.map((q) => ({ ...q, cert: c.slug, code: c.code })));
  const tcodes = TCODES.map((t) => ({ ...t, slug: tcodeSlug(t.code) }));
  return [-1, 0, 1].map((shift) => {
    const day = dayNumber() + shift;
    return { day, challenge: pickOfTheDay(challenges, 7, day), question: pickOfTheDay(questions, 11, day), tcode: pickOfTheDay(tcodes, 5, day) };
  });
}

export default function Home() {
  return (
    <main>
      <JsonLd
        data={[
          ORGANIZATION,
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            inLanguage: "en",
            publisher: { "@id": ORGANIZATION["@id"] },
          },
        ]}
      />
      <Hero />

      <Section id="today" eyebrow="Today" title="Five minutes a day." intro="One thing to solve, one to answer, one to know. New at midnight.">
        <TodayBoard days={daySets()} />
      </Section>

      <Section
        id="run"
        eyebrow="Practice"
        title="This is ABAP. Press Run."
        intro="It runs right here, database tables included. The practice arena has challenges with real tests, and you need no SAP system for any of them."
      >
        <RunAbap snippets={EXAMPLES.filter((x) => ["sql", "group", "class"].includes(x.id)).map((x) => ({ ...x, link: playgroundLink(x.code) }))} />
      </Section>

      <Section
        id="case"
        eyebrow="One company, every path"
        title="Every lesson builds part of HomeCrew."
        intro="HomeCrew is fictional: air-con, plumbing and cleaning across Malaysia and Singapore, big enough to run SAP. Each path fixes one of its problems, so what you learn in one path shows up in the next."
      >
        <CaseFile />
      </Section>

      <Section
        id="why-now"
        eyebrow="Why these paths, now"
        title="Four dates behind these paths."
        intro="What changed, what it means for the work, and the path that covers it."
      >
        <WhyNow />
      </Section>

      <section className="px-5 md:px-8">
        <div className="reveal mx-auto max-w-300">
          <Feature
            name="Labs"
            title="Break BTP on purpose."
            body="The first lab is a working model of a BTP landscape: global account, subaccount, destinations and the S/4HANA behind them. Remove one piece and see exactly what stops working, and why."
            href="/labs"
            cta="see labs"
            preview={
              <Panel caption="fullstacksap.com/labs/btp-landscape">
                <BtpLabPreview />
              </Panel>
            }
          />
        </div>
      </section>

      <Section id="faq" eyebrow="Questions" title="Before you start.">
        <Faq />
      </Section>
    </main>
  );
}
