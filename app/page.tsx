import type { Metadata } from "next";
import Link from "next/link";
import Section from "./components/Section";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";
import Bench from "./components/home/Bench";
import TodayLink from "./components/home/TodayLink";
import { CASES } from "./components/home/cases";
import PathList from "./components/PathList";
import { quietButton } from "./components/practice/bits";
import WhyNow from "./components/home/WhyNow";
import RunAbap from "./components/home/RunAbap";
import JsonLd from "./components/JsonLd";
import { EXAMPLES } from "./components/practice/examples";
import { dayNumber, pickOfTheDay } from "@/lib/day";
import { getCertifications } from "@/lib/certifications";
import { getChallenges, toMeta } from "@/lib/practice";
import { playgroundLink } from "@/lib/reference";
import { highlight } from "@/lib/highlight";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { TRACKS, getTrack } from "@/lib/tracks";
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
    return { day, challenge: pickOfTheDay(challenges, 7, day), question: pickOfTheDay(questions, 11, day) };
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

      <Section id="run" title="This is ABAP. Press Run." intro="It runs in your browser, database tables included. You don't need an SAP system." action={<TodayLink days={days.map((d) => ({ day: d.day, slug: d.challenge.slug, title: d.challenge.title }))} />}>
        <RunAbap snippets={snippets} />
      </Section>

      <Section id="bench" title="Everything here works." intro="Break it, answer it, search it.">
        <Bench days={days} />
      </Section>

      <Section
        id="paths"
        title="One company, every path."
        intro="HomeCrew is fictional: air-con, plumbing and cleaning across Malaysia and Singapore, big enough to run SAP. Each path solves one of its problems."
        action={
          <Link href="/guides" className={quietButton}>
            All {TRACKS.length} paths
          </Link>
        }
      >
        <PathList paths={CASES.filter((c) => isTrackOpen(c.slug)).map((c, i) => ({ track: getTrack(c.slug)!, n: i + 1, text: c.situation }))} />
      </Section>

      <Section id="why-now" title="Why now." intro="Four dates that decide what SAP developers work on, and the path for each.">
        <WhyNow />
      </Section>

      <Section id="faq" title="Before you start.">
        <Faq />
      </Section>
    </main>
  );
}
