import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import TrackGrid from "../components/TrackGrid";
import { TRACKS } from "@/lib/tracks";
import { getPublishedLessons } from "@/lib/guides";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description:
    "Structured SAP guides, starting from the basics: what SAP is and how a company runs on it, then ABAP, CAP, integration, BTP and Fiori.",
  path: "/guides",
});

export default function GuidesPage() {
  const live = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
  return (
    <main className="pt-20">
      <Section
        h1
        id="guides"
        eyebrow={`${TRACKS.length} paths, ${live} lessons`}
        title="Learn SAP in order."
        intro="Start with SAP Basics, even if you already code. Every later path assumes you know how a company runs on SAP."
      >
        <TrackGrid />
      </Section>
    </main>
  );
}
