import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { getCertification, getCertifications } from "@/lib/certifications";

export const alt = "SAP certification practice on fullstackSAP";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = () => getCertifications().map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCertification((await params).slug);
  return ogImage({ wears: "certifications", eyebrow: `${c?.code ?? "SAP"}, free practice`, title: c?.title ?? "Certification practice", description: "For the new exam format: tasks, scenarios and original questions." });
}
