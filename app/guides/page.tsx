import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import TrackGrid from "../components/TrackGrid";
import { TRACKS } from "@/lib/tracks";
import { getLessons } from "@/lib/guides";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description:
    "Structured SAP guides, starting from the basics: what SAP is and how a company runs on it, then ABAP, CAP, integration, BTP and Fiori.",
  path: "/guides",
});

export default function GuidesPage() {
  const planned = TRACKS.reduce((n, t) => n + getLessons(t.slug).length, 0);
  return (
    <main className="pt-24">
      <Section h1
        id="guides"
        eyebrow={`Curriculum · ${TRACKS.length} tracks · ${planned} lessons planned`}
        title="Learn SAP in order."
        intro="Start with SAP Basics, even if you already code. Every later track assumes you know how a company runs on SAP."
      >
        <TrackGrid />
      </Section>
    </main>
  );
}
