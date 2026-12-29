import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { ENGINES, getChallenge, getChallenges } from "@/lib/practice";

export const alt = "A coding challenge on fullstackSAP";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = () => getChallenges().map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getChallenge((await params).slug);
  return ogImage({ wears: "practice", eyebrow: `${c ? ENGINES[c.engine] : "Practice"} challenge, ${c?.difficulty ?? ""}`, title: c?.title ?? "Practice", description: "Solve it in your browser. No SAP system, no sign-up." });
}
