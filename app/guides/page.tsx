import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "../components/Section";
import EditionChoice, { EditionScope } from "../components/EditionChoice";
import PathCards from "../components/PathCards";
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
        <EditionScope>
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-[14px] text-muted-foreground">Which S/4HANA do you work with?</span>
          <EditionChoice />
        </div>
        <PathCards from={1} paths={TRACKS.filter((t) => isTrackOpen(t.slug) && !t.elective)} />
        <h2 className="title mt-20 mb-2">Electives.</h2>
        <p className="mb-8 text-[16px] text-muted-foreground">Take these when your work needs them.</p>
        <PathCards paths={TRACKS.filter((t) => isTrackOpen(t.slug) && t.elective)} />
        </EditionScope>
      </Section>
    </main>
  );
}
