import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: learn SAP by playing with it";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Free and open source",
    title: "Learn SAP by playing with it.",
    description: "Run ABAP in your browser. No SAP system, no sign-up.",
  });
}
