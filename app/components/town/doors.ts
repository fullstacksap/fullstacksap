/** Every building in the town is a door to a part of the site. Ids match PLACES in scene.ts. */
export const DOORS: { id: string; label: string; href: string }[] = [
  { id: "guides", label: "Guides", href: "/guides" },
  { id: "certify", label: "Exams", href: "/certifications" },
  { id: "ai", label: "Business AI", href: "/guides/business-ai" },
  { id: "labs", label: "Labs", href: "/labs" },
  { id: "reference", label: "Reference", href: "/reference" },
  { id: "practice", label: "Practice", href: "/practice" },
  { id: "integration", label: "Integration", href: "/guides/integration-suite" },
  { id: "homecrew", label: "HomeCrew", href: "/guides/cap" },
];
