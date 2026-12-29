import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: Tcodes, words, syntax";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ wears: "reference", eyebrow: "Reference", title: "Tcodes, words, syntax", description: "The things you look up in every SAP project." });
}
