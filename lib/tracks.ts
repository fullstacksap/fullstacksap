/**
 * Learning tracks, in the order a beginner should take them.
 * A track is open only when its folder in content/guides/ has at least one
 * published lesson; otherwise it shows blurred as "Upcoming".
 */
export type Track = {
  slug: string;
  area: string;
  title: string;
  description: string;
};

export const TRACKS: Track[] = [
  {
    slug: "sap-basics",
    area: "Start here",
    title: "SAP Basics",
    description:
      "What SAP is, how a company runs on it, and the words everyone else assumes you know.",
  },
  {
    slug: "abap",
    area: "Development",
    title: "ABAP",
    description: "Classic and object-oriented ABAP, then RAP and CDS on ABAP Cloud.",
  },
  {
    slug: "cap",
    area: "Development",
    title: "CAP",
    description: "Build CAP services and take them from cds init to running on BTP.",
  },
  {
    slug: "cpi",
    area: "Integration",
    title: "CPI",
    description: "iFlows, adapters and mappings, plus the debugging that goes with them.",
  },
  {
    slug: "pipo",
    area: "Integration",
    title: "PI/PO",
    description: "IDocs, mappings, channels and monitoring, and the path to Integration Suite.",
  },
  {
    slug: "btp",
    area: "Platform",
    title: "BTP",
    description: "Subaccounts, services and connectivity: the pieces S/4 extensions sit on.",
  },
  {
    slug: "fiori",
    area: "Frontend",
    title: "Fiori and UI5",
    description: "Fiori elements, freestyle UI5, and how the apps reach S/4HANA.",
  },
];

export const getTrack = (slug: string) => TRACKS.find((t) => t.slug === slug);
