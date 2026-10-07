import type { Metadata } from "next";
import Link from "next/link";
import Hero from "./components/Hero";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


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

type Featured = {
  section: "Guides" | "Labs" | "Blog";
  title: string;
  description: string;
  href: string;
};

// Hand-curated for now (3–4 cards, one per source section where possible).
// Add a Blog entry here once there's a post worth featuring.
const FEATURED: Featured[] = [
  {
    section: "Guides",
    title: "Full Stack SAP curriculum",
    description:
      "A sequenced path through BTP, CAP, ABAP Cloud and RAP, Fiori and UI5, CPI, APIM, Event Mesh and FI. Modules are added as they ship.",
    href: "/guides",
  },
  {
    section: "Labs",
    title: "ABAP MCP Server",
    description:
      "Exposes ABAP development tooling to AI assistants through the Model Context Protocol.",
    href: "/labs",
  },
  {
    section: "Labs",
    title: "CPI BAU Downtime Scheduler",
    description:
      "Automates scheduling of CPI downtime windows for business-as-usual operations.",
    href: "/labs",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section
        aria-labelledby="workbench"
        className="relative z-5 border-t border-border px-5 py-16 md:px-10"
      >
        <h2
          id="workbench"
          className="mb-8 text-2xl font-bold tracking-tight md:text-3xl"
        >
          From the workbench
        </h2>

        <div className="reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group block rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Card className="h-full transition-colors group-hover:bg-accent">
                <CardHeader>
                  <Badge variant="outline" className="mb-2 w-fit">
                    {item.section}
                  </Badge>
                  <CardTitle className="font-heading text-base font-bold">
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}