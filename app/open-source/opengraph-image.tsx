import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: Tools for SAP developers";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ wears: "open-source", eyebrow: "Open source", title: "Tools for SAP developers", description: "By SAP and by the community, with licence and last change." });
}
