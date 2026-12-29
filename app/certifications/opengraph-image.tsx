import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "fullstackSAP: Practice for SAP's new exams";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ wears: "certifications", eyebrow: "Certifications", title: "Practice for SAP's new exams", description: "Tasks in a system, or a talk with an AI avatar. Practise both." });
}
