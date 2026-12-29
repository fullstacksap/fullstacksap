import type { Metadata } from "next";
import Section from "./components/Section";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";
import CaseFile from "./components/home/CaseFile";
import Dots from "./components/home/Dots";
import Toolbox from "./components/home/Toolbox";
import WhyNow from "./components/home/WhyNow";
import RunAbap from "./components/home/RunAbap";
import TodayBoard, { type DaySet } from "./components/home/TodayBoard";
import JsonLd from "./components/JsonLd";
import { EXAMPLES } from "./components/practice/examples";
import { dayNumber, pickOfTheDay } from "@/lib/day";
import { getCertifications } from "@/lib/certifications";
import { getChallenges, toMeta } from "@/lib/practice";
import { playgroundLink, TCODES, tcodeSlug } from "@/lib/reference";
import { highlight } from "@/lib/highlight";
import { getPublishedLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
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

export default async function Home() {
  const snippets = await Promise.all(
    EXAMPLES.filter((x) => ["sql", "group", "class"].includes(x.id)).map(async (x) => ({ ...x, link: playgroundLink(x.code), html: await highlight(x.code, "abap") }))
  );
  const lessons = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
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
      <Hero lessons={lessons} />

      <Section id="run" title="This is ABAP. Press Run." intro="It runs right here, database tables included. You need no SAP system for any of it.">
        <RunAbap snippets={snippets} />
      </Section>

      <Section
        id="case"
        title="One company, and everything that goes wrong there."
        intro="HomeCrew is fictional: air-con, plumbing and cleaning across Malaysia and Singapore, big enough to run SAP. Each path fixes one of its problems, so what you learn in one shows up in the next."
      >
        <CaseFile />
      </Section>

      <Section id="tools" title="The rest of the town.">
        <Toolbox />
      </Section>

      <Section id="today" title="Five minutes a day." intro="One thing to solve, one to answer, one to know. New at midnight.">
        <TodayBoard days={daySets()} />
      </Section>

      <Section id="dots" title="Connecting the dots in SAP." intro="S/4HANA sits in the middle. Everything you learn here connects to it in one of three ways.">
        <Dots />
      </Section>

      <Section id="why-now" title="Four dates behind these paths." intro="What changed, what it means for the work, and the path that covers it.">
        <WhyNow />
      </Section>

      <Section id="faq" title="Before you start.">
        <Faq />
      </Section>
    </main>
  );
}
