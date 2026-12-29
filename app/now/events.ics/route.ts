import { NOW } from "@/lib/now";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";
export const revalidate = 3600;

const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
const compact = (d: string) => d.replaceAll("-", "");
/** All-day events end on the next day in iCalendar. */
const dayAfter = (d: string) => new Date(Date.parse(`${d}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
/** Lines longer than 75 bytes are folded. */
const fold = (line: string) => line.match(/.{1,60}/gu)?.join("\r\n ") ?? line;

export function GET() {
  const stamp = `${compact(NOW.checked)}T000000Z`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//fullstackSAP//SAP events//EN",
    "X-WR-CALNAME:SAP events by fullstackSAP",
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    ...NOW.events.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${compact(e.start)}-${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@fullstacksap.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(e.start)}`,
      `DTEND;VALUE=DATE:${compact(dayAfter(e.end ?? e.start))}`,
      `SUMMARY:${escape(e.title)}`,
      `LOCATION:${escape(e.place)}`,
      `DESCRIPTION:${escape(`${e.text} ${e.source} · ${absoluteUrl("/now")}`)}`,
      `URL:${e.source}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return new Response(lines.map(fold).join("\r\n") + "\r\n", { headers: { "content-type": "text/calendar; charset=utf-8" } });
}
