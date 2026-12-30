import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: connecting the dots in SAP";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Free, open-source SAP lessons. ABAP runs in your browser.",
    title: "Connecting the dots in",
    mark: true,
  });
}
