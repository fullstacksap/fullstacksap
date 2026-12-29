import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: ABAP that runs in your browser";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ wears: "practice", eyebrow: "Practice", title: "ABAP that runs in your browser", description: "Challenges with real tests, and an empty editor." });
}
