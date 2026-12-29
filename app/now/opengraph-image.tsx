import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: Is the SAP trial back?";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ wears: "now", eyebrow: "Right now", title: "Is the SAP trial back?", description: "Free systems, offers, events and changes for developers." });
}
