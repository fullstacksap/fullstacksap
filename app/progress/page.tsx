import type { Metadata } from "next";
import Section from "../components/Section";
import ProgressBoard from "../components/progress/ProgressBoard";
import { getCertifications } from "@/lib/certifications";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { getChallenges } from "@/lib/practice";
import { pageMetadata } from "@/lib/seo";
import { signInOn } from "@/lib/sign-in";
import { TRACKS } from "@/lib/tracks";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Your progress", description: "Your lessons, challenges and exam results on fullstackSAP, kept in your own browser.", path: "/progress" }),
  robots: { index: false },
};

export default function ProgressPage() {
  return (
    <main>
      <Section id="progress" h1 eyebrow="Your progress" title="How far you've come." intro="You don't need an account. This page reads what your browser remembers.">
        <ProgressBoard
          signIn={signInOn}
          paths={TRACKS.filter((t) => isTrackOpen(t.slug)).map((t) => ({ slug: t.slug, title: t.title, lessons: getPublishedLessons(t.slug).map((l) => ({ slug: l.slug, title: l.frontmatter.title })) }))}
          challenges={getChallenges().length}
          certs={getCertifications().map((c) => ({ slug: c.slug, code: c.code, title: c.title, questions: c.questions.length }))}
        />
      </Section>
    </main>
  );
}
