import type { Metadata } from "next";
import Link from "next/link";
import Section from "./components/Section";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";
import Bench from "./components/home/Bench";
import CaseList from "./components/home/CaseList";
import TodayBoard from "./components/home/TodayBoard";
import { quietButton } from "./components/practice/bits";
import WhyNow from "./components/home/WhyNow";
import RunAbap from "./components/home/RunAbap";
import JsonLd from "./components/JsonLd";
import { EXAMPLES } from "./components/practice/examples";
import { dayNumber, pickOfTheDay } from "@/lib/day";
import { getCertifications } from "@/lib/certifications";
import { getChallenges, toMeta } from "@/lib/practice";
import { TCODES, playgroundLink, tcodeSlug } from "@/lib/reference";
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
function threeDays() {
  const challenges = getChallenges().map(toMeta);
  const questions = getCertifications().flatMap((c) => c.questions.map((q) => ({ ...q, cert: c.slug, code: c.code })));
  return [-1, 0, 1].map((shift) => {
    const day = dayNumber() + shift;
    const tcode = pickOfTheDay(TCODES, 5, day);
    return { day, challenge: pickOfTheDay(challenges, 7, day), question: pickOfTheDay(questions, 11, day), tcode: { ...tcode, slug: tcodeSlug(tcode.code) } };
  });
}

export default async function Home() {
  const snippets = await Promise.all(
    EXAMPLES.filter((x) => ["sql", "group", "class"].includes(x.id)).map(async (x) => ({ ...x, link: playgroundLink(x.code), html: await highlight(x.code, "abap") }))
  );
  const days = threeDays();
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

      <Section id="today" title="Five minutes a day." intro="One thing to solve, one to answer, one to know. New at midnight.">
        <TodayBoard days={days} />
      </Section>

      <Section
        id="run"
        title="This is ABAP. Press Run."
        intro="It runs right here, database tables included. You don't need an SAP system."
        action={
          <Link href="/practice" className={quietButton}>
            All {getChallenges().length} challenges
          </Link>
        }
      >
        <RunAbap snippets={snippets} />
      </Section>

      <Section
        id="paths"
        title="Every lesson builds part of HomeCrew."
        intro="HomeCrew is fictional: air-con, plumbing and cleaning across Malaysia and Singapore, big enough to run SAP. Each path solves one of its problems."
        action={
          <Link href="/guides" className={quietButton}>
            All {TRACKS.length} paths
          </Link>
        }
      >
        <CaseList />
      </Section>

      <Section id="bench" title="Everything here works." intro="Break it, look it up, practise it.">
        <Bench />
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
