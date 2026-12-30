/**
 * Learning paths, in the order a beginner should take them (see the
 * sap-lesson-author skill). Electives sit outside the main line.
 * A path opens only when content/guides/<slug>/ has at least one live lesson.
 */
export type Track = {
  slug: string;
  area: string;
  title: string;
  description: string;
  elective?: boolean;
};

export const TRACKS: Track[] = [
  {
    slug: "sap-basics",
    area: "Start here",
    title: "SAP Basics",
    description: "What SAP is, how a company runs on it, and the words everyone else assumes you know.",
  },
  {
    slug: "abap-basics",
    area: "Development",
    title: "ABAP basics",
    description: "The language: syntax, the data dictionary, internal tables and the debugger.",
  },
  {
    slug: "abap-cloud",
    area: "Development",
    title: "ABAP Cloud: RAP and CDS",
    description: "Data models in CDS, business objects in RAP, and OData services on top.",
  },
  {
    slug: "cap",
    area: "Development",
    title: "CAP",
    description: "Build HomeCrew's booking and job tracking app with CAP, from cds init on your laptop to production.",
  },
  {
    slug: "fiori",
    area: "Frontend",
    title: "Fiori and UI5",
    description: "Fiori elements on top of RAP or CAP, then freestyle UI5.",
  },
  {
    slug: "integration-suite",
    area: "Integration",
    title: "Integration Suite (CPI)",
    description: "iFlows, adapters and mappings, API Management, and how to debug a failed message.",
  },
  {
    slug: "business-ai",
    area: "AI",
    title: "SAP Business AI",
    description: "Joule, the generative AI hub, and CAP apps that call an LLM safely.",
  },
  {
    slug: "ai-at-work",
    area: "AI",
    title: "AI for SAP developers",
    description: "Work faster with AI assistants and MCP servers, check what they write, and know what you may not paste.",
  },
  {
    slug: "grow",
    area: "Elective",
    title: "GROW (Public Edition)",
    description: "S/4HANA in the public cloud: what you can't do there, key user tools, ABAP Cloud, and the way to BTP.",
    elective: true,
  },
  {
    slug: "beyond-sap",
    area: "Elective",
    title: "Beyond SAP",
    description: "The open tools next to SAP: Apache Camel, events, Python, and how integration platforms compare.",
    elective: true,
  },
  {
    slug: "pi-po",
    area: "Elective",
    title: "PI/PO",
    description: "For people supporting existing PI/PO landscapes: IDocs, channels, monitoring and migration.",
    elective: true,
  },
  {
    slug: "btp-admin",
    area: "Elective",
    title: "BTP administration",
    description: "Global accounts, subaccounts, entitlements, destinations and the Cloud Connector.",
    elective: true,
  },
];

export const getTrack = (slug: string) => TRACKS.find((t) => t.slug === slug);
