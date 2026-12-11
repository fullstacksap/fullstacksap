import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Full Stack SAP: learn SAP development for free, step by step";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Free SAP guides",
    title: "Learn SAP development, one lesson at a time",
    description: "From what SAP is to ABAP, CAP, integration and BTP. Free tools and trials only.",
  });
}
