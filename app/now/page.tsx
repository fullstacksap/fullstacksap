import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Section from "../components/Section";
import { comingEvents, NOW, openOffers, readable, trialNotice, type System } from "@/lib/now";
import { pageMetadata } from "@/lib/seo";
import { REPO } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Is the SAP trial back? Free systems, offers and events",
  description: "Which free SAP systems work today, what's free right now, the next SAP events, and what has changed for developers. Checked against SAP's own pages.",
  path: "/now",
  ownImage: true,
});

const STATE = {
  on: { label: "Works", dot: "bg-live", text: "text-live" },
  off: { label: "Offline", dot: "bg-destructive", text: "text-destructive" },
  gone: { label: "Discontinued", dot: "bg-dim", text: "text-muted-foreground" },
} as const;

const Out = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
    {children}
  </a>
);

function SystemRow({ s, note }: { s: System; note?: string }) {
  const state = STATE[s.state];
  return (
    <li className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[8rem_minmax(0,1fr)_12rem]">
      <span className={`flex items-center gap-2.5 self-start text-[14px] leading-[22px] ${state.text}`}>
        <span aria-hidden className={`size-1.5 rounded-full ${state.dot}`} />
        {state.label}
      </span>
      <div className="min-w-0">
        <h3 className="text-[15px]">{s.name}</h3>
        <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-pretty text-muted-foreground">
          {s.text} {note}
        </p>
      </div>
      <p className="text-[14px] md:text-right">
        {s.instead && s.link && (
          <Link href={s.link} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
            {s.instead}
          </Link>
        )}
        {!s.instead && <Out href={s.source}>Open</Out>}
      </p>
    </li>
  );
}

export default async function NowPage() {
  const notice = await trialNotice();
  const events = comingEvents();
  const offers = openOffers();
  const trialOff = NOW.systems.some((s) => s.live === "btp" && s.state === "off");

  return (
    <main>
      <JsonLd
        data={events.map((e) => ({
          "@type": "Event",
          name: e.title,
          description: e.text,
          startDate: e.start,
          endDate: e.end ?? e.start,
          url: e.source,
          eventAttendanceMode: `https://schema.org/${e.place === "Online" ? "Online" : "Offline"}EventAttendanceMode`,
          location: e.place === "Online" ? { "@type": "VirtualLocation", url: e.source } : { "@type": "Place", name: e.place, address: e.place },
          ...(e.cost === "free" ? { isAccessibleForFree: true } : {}),
        }))}
      />
      <Section
        h1
        id="systems"
        eyebrow={`Read on ${readable(NOW.checked)}`}
        title={trialOff ? "The SAP trial is still offline." : "Free SAP systems, today."}
        intro={
          trialOff
            ? "Here's what works in the meantime, and what we use in its place. We look at SAP's page every hour, so you don't have to."
            : "What you can use without paying, and what you need for it."
        }
      >
        <ul className="panel [&>li]:border-b [&>li]:border-border [&>li]:px-5 [&>li:last-child]:border-0">
          {NOW.systems.map((s) => (
            <SystemRow
              key={s.name}
              s={s}
              note={
                s.live !== "btp" ? undefined
                : notice === "notice" ? "The notice was still on SAP's page in the last hour."
                : notice === "clear" ? "The notice has disappeared from SAP's page. Try it, and tell us if it works."
                : undefined
              }
            />
          ))}
        </ul>
      </Section>

      <Section id="free" title="Free right now.">
        <ul className="grid gap-4 md:grid-cols-2">
          {offers.map((o) => (
            <li key={o.title} data-tone="teal" className="panel tint flex flex-col p-6">
              <p className="label mb-2 text-dim">{o.until ? `Until ${readable(o.until)}` : "No end date"}</p>
              <h3 className="mb-2 text-[15px]">{o.title}</h3>
              <p className="mb-4 text-[14.5px] leading-relaxed text-pretty text-muted-foreground">{o.text}</p>
              <p className="mt-auto flex gap-5 text-[14px]">
                <Out href={o.source}>To SAP&apos;s page</Out>
                {o.link && (
                  <Link href={o.link} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                    Practise first
                  </Link>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="events"
        title="Events."
        intro={
          <>
            Meet people who do the same work. SAP Inside Tracks are run by the community and cost nothing. Subscribe to the{" "}
            <a href="/now/events.ics" className="text-foreground underline decoration-foreground/30 underline-offset-4">
              calendar
            </a>
            , and new ones appear by themselves.
          </>
        }
      >
        <ul className="panel">
          {events.map((e) => (
            <li key={e.title + e.start} className="grid gap-x-6 gap-y-1 border-b border-border px-5 py-5 last:border-0 md:grid-cols-[8rem_minmax(0,1fr)_7rem]">
              <p className="font-mono text-[13px] leading-[1.7] text-brand tabular-nums">
                {readable(e.start, true)}
                {e.end && ` to ${Number(e.end.slice(8))}`}
              </p>
              <div className="min-w-0">
                <h3 className="text-[15px]">
                  <Out href={e.source}>{e.title}</Out>
                </h3>
                <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-pretty text-muted-foreground">
                  {e.place}. {e.text}
                </p>
              </div>
              <p className={`text-[14px] md:text-right ${e.cost === "free" ? "text-live" : "text-muted-foreground"}`}>{e.cost === "see page" ? "price: see page" : e.cost}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="changes"
        title="What changed for developers."
        intro={
          <>
            Only things that change your work, each with its source. The longer story is in the{" "}
            <Link href="/blog" className="text-foreground underline decoration-foreground/30 underline-offset-4">
              monthly post
            </Link>
            .
          </>
        }
      >
        <ol className="panel">
          {NOW.changes.map((c) => (
            <li key={c.title} className="grid gap-x-6 gap-y-1 border-b border-border px-5 py-5 last:border-0 md:grid-cols-[8rem_minmax(0,1fr)_7rem]">
              <p className="font-mono text-[13px] leading-[1.7] text-brand tabular-nums">{readable(c.date, true)}</p>
              <div className="max-w-2xl text-[15px] leading-relaxed text-pretty text-muted-foreground">
                <h3 className="inline text-foreground">{c.title}</h3>{" "}
                {c.text}{" "}
                {c.link && (
                  <>
                    <Link href={c.link} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                      What it means
                    </Link>
                    {" · "}
                  </>
                )}
                <Out href={c.source}>Source</Out>
              </div>
              <p className="text-[13px] text-dim max-md:row-start-1 max-md:justify-self-end md:text-right">{c.area}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[13px] text-dim">
          Something missing or wrong? This page is one file.{" "}
          <Out href={`${REPO.home}/edit/main/content/now/now.json`}>Change it on GitHub</Out>
        </p>
      </Section>
    </main>
  );
}

