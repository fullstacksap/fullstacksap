import data from "@/content/now/now.json";

export type System = { name: string; state: "on" | "off" | "gone"; live?: string; text: string; instead?: string; link?: string; source: string };
export type Offer = { until?: string; title: string; text: string; link?: string; source: string };
export type SapEvent = { start: string; end?: string; title: string; place: string; cost: "free" | "paid" | "see page"; text: string; source: string };
export type Change = { date: string; area: string; title: string; text: string; link?: string; source: string };

export const NOW = data as { checked: string; systems: System[]; offers: Offer[]; events: SapEvent[]; changes: Change[] };

const today = () => new Date().toISOString().slice(0, 10);
/** What's over drops out by itself. The pages rebuild every hour. */
export const openOffers = () => NOW.offers.filter((o) => !o.until || o.until >= today());
export const comingEvents = () => NOW.events.filter((e) => (e.end ?? e.start) >= today());

const TRIAL_PAGE = "https://www.sap.com/products/technology-platform/trial.html";

/**
 * Reads SAP's trial page at most once an hour and looks for its outage notice.
 * "notice": still there. "clear": the page loads without it. "unknown": no answer, so we say nothing.
 */
export async function trialNotice(): Promise<"notice" | "clear" | "unknown"> {
  try {
    const res = await fetch(TRIAL_PAGE, { next: { revalidate: 3600 }, headers: { "user-agent": "fullstacksap.com status check (hourly)" }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return "unknown";
    const html = await res.text();
    if (/temporarily offline/i.test(html)) return "notice";
    return /trial/i.test(html) && html.length > 20_000 ? "clear" : "unknown";
  } catch {
    return "unknown";
  }
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12-17" → "17 December 2026", "2026-06" → "June 2026". */
export function readable(date: string, short = false): string {
  const [y, m, d] = date.split("-");
  const month = short ? MONTHS[Number(m) - 1].slice(0, 3) : MONTHS[Number(m) - 1];
  return `${d ? `${Number(d)} ` : ""}${month} ${y}`;
}
