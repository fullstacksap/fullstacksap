import type { Metadata } from "next";
import Section from "../components/Section";
import TrackList from "../components/TrackList";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Structured SAP guides, starting from the basics: what SAP is, how a company runs on it, then ABAP, CAP, integration, BTP and Fiori.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <main className="pt-16">
      <Section
        id="guides"
        eyebrow="Guides"
        title="Learn SAP in order."
        intro="Start with SAP Basics, even if you already code. Every later track assumes you know how a company runs on SAP."
      >
        <TrackList />
      </Section>
    </main>
  );
}
