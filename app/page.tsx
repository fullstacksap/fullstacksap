import type { Metadata } from "next";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import LatestPosts from "./components/LatestPosts";
import Newsletter from "./components/Newsletter";
import Quotes from "./components/Quotes";
import ProcessFigure from "./components/ProcessFigure";
import Section from "./components/Section";
import Tracks from "./components/Tracks";

export const metadata: Metadata = {
  title: "Full Stack SAP — S/4HANA, ABAP, CAP, CPI, Fiori, BTP",
  description:
    "Technical articles, guides, and deep dives on SAP S/4HANA, ABAP (classic & RAP/CDS), CPI/Integration Suite, Fiori, and BTP development — written from real implementation and AMS work.",
  keywords: [
    "SAP blog",
    "S/4HANA tutorial",
    "ABAP RAP development",
    "SAP CPI iFlow guide",
    "SAP Fiori development guide",
    "SAP BTP tutorial",
    "SAP integration suite",
    "ABAP CDS views",
    "SAP technical blog",
    "S/4HANA AMS guide",
    "SAP developer resources",
  ],
  authors: [{ name: "Muhammad Ariff Azman" }],
  creator: "Muhammad Ariff Azman",
  openGraph: {
    title: "Full Stack SAP",
    description:
      "Technical articles and guides on SAP S/4HANA, BTP, CPI, ABAP, and Fiori development.",
    url: "https://fullstacksap.com",
    siteName: "fullstacksap.com",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack SAP",
    description:
      "Technical articles and guides on SAP S/4HANA, BTP, CPI, ABAP, and Fiori development.",
  },
  alternates: {
    canonical: "https://fullstacksap.com",
  },
};

export default function Home() {
  return (
    <div className="relative">
      {/* Left guide rail: one dashed line for the whole page, on the same
          edge the section content starts at. New sections stay to its right. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[max(1.25rem,calc((100%-87.5rem)/2))] z-0 w-px md:left-[max(2.5rem,calc((100%-87.5rem)/2))]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 16%, var(--background)) 0 4px, transparent 4px 6px)",
        }}
      />

      <Hero />

      <HowItWorks />

      <Quotes />

      <Section
        id="labs"
        eyebrow="Labs"
        title="Break it on purpose."
        intro="Interactive figures where you run a process, break one part and see what you would check."
      >
        <ProcessFigure />
      </Section>

      <Tracks />

      <LatestPosts />

      <Newsletter />
    </div>
  );
}