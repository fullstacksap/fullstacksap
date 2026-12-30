import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import PathList from "../components/PathList";
import { TRACKS } from "@/lib/tracks";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description:
    "Structured SAP guides, starting from the basics: what SAP is and how a company runs on it, then ABAP, CAP, integration, BTP and Fiori.",
  path: "/guides",
});

export default function GuidesPage() {
  const live = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
  return (
    <main>
      <Section
        h1
        id="guides"
        eyebrow={`${TRACKS.length} paths, ${live} lessons`}
        title="Learn SAP in order."
        intro="Start with SAP Basics, even if you already code. Every later path assumes you know how a company runs on SAP."
      >
        <PathList paths={TRACKS.filter((t) => isTrackOpen(t.slug)).map((t, i) => ({ track: t, n: i + 1, text: t.description }))} />
      </Section>
    </main>
  );
}
