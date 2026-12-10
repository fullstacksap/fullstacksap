import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import { SAP_CERTS } from "@/lib/site";
import StartPanel from "./components/StartPanel";
import TrackGrid from "./components/TrackGrid";
import Section from "./components/Section";
import Upcoming from "./components/Upcoming";
import Feature from "./components/home/Feature";
import Panel from "./components/home/Panel";
import BtpLabPreview from "./components/home/BtpLabPreview";
import HeroDots from "./components/home/HeroDots";
import SapLandscape from "./components/home/SapLandscape";

export const metadata: Metadata = {
  title: { absolute: "Full Stack SAP — learn SAP from the ground up" },
  description:
    "Free, structured SAP guides that start at what SAP is and build up to ABAP, CAP, integration and BTP. Written by a working SAP consultant.",
  openGraph: {
    title: "Full Stack SAP",
    description: "Free, structured SAP guides that start from the basics.",
    url: "/",
    siteName: "Full Stack SAP",
    locale: "en_MY",
    type: "website",
  },
  alternates: { canonical: "/" },
};

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-6 font-mono text-[14px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

function dateText(d: unknown): string {
  return d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? "");
}

export default function Home() {
  const basics = getLessons("sap-basics");
  const liveLessons = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
  const plannedLessons = TRACKS.reduce((n, t) => n + getLessons(t.slug).length, 0);
  const posts = getAllPosts();

  const stats = [
    { value: String(liveLessons), label: "Lessons live" },
    { value: String(plannedLessons), label: "Lessons planned" },
    { value: String(TRACKS.length), label: "Tracks" },
    { value: String(posts.length), label: "Field notes" },
    { value: String(SAP_CERTS.length), label: "SAP certs behind it" },
    { value: "RM0", label: "Price. No account" },
  ];

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-5 pt-32 pb-20 md:px-8 md:pt-40">
        <HeroDots />
        <div className="relative mx-auto grid max-w-300 items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="mb-6 text-[clamp(38px,5.6vw,68px)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              Learn SAP from the ground up.
            </h1>
            <p className="mb-9 max-w-xl text-[18px] leading-relaxed text-muted-foreground">
              Guides that start at what SAP actually is, then build up to ABAP, CAP, integration and BTP. One topic
              at a time, written by someone who does this for a living.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/guides/sap-basics" className={`${pill} bg-foreground text-background hover:opacity-85`}>
                Start SAP Basics
              </Link>
              <Link
                href="/guides"
                className={`${pill} border border-border text-foreground hover:border-foreground/40`}
              >
                Browse the curriculum
              </Link>
            </div>
            <p className="label mt-5 text-dim">
              Free · no account · lesson 01 takes {basics[0]?.readingTime ?? 5} minutes
            </p>
          </div>
          <StartPanel />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-300 border-t border-border py-10">
          <dl className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-mono text-[clamp(30px,3.4vw,42px)] font-bold tracking-tight">{s.value}</dd>
                <dt className="label mt-1 text-[10px] text-dim">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── How the pieces connect ── */}
      <Section
        id="landscape"
        eyebrow="The landscape"
        title="How the pieces connect."
        intro="The systems this site teaches, and what travels between them. Hover or tap any box."
      >
        <SapLandscape />
      </Section>

      {/* ── What this is ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-300 gap-6 border-t border-border py-14 md:grid-cols-[16rem_minmax(0,1fr)]">
          <p className="label text-brand">What is Full Stack SAP?</p>
          <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed">
            <p>
              SAP is the system big companies run on: sales, stock, purchasing and accounting in one place. Learning it
              usually means piecing things together from scattered docs, forum threads and busy colleagues.
            </p>
            <p className="text-muted-foreground">
              This is one ordered path instead. Start with how a company runs on SAP, then pick a technical track.
              Every lesson assumes only the ones before it. Examples come from real project work, with no client names
              and no internal code.
            </p>
          </div>
        </div>
      </section>

      {/* ── Curriculum ── */}
      <Section
        id="curriculum"
        eyebrow={`Curriculum · ${TRACKS.length} tracks · ${plannedLessons} lessons planned`}
        title="Take it in order."
        intro="SAP Basics first, whatever your background. The other tracks open as I finish writing them."
      >
        <TrackGrid />
      </Section>

      {/* ── Every way in ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-300 pt-10">
          <Feature
            n={1}
            of={3}
            name="Guides"
            title="Short lessons. One idea each."
            body="Each lesson starts with a concrete example, explains the idea behind it, and ends with a recap. Read them in order and nothing assumes knowledge you have not met yet."
            href="/guides/sap-basics"
            cta="open SAP Basics"
            preview={
              <Panel caption="fullstacksap.com/guides/sap-basics" meta={`${basics.length} lessons`}>
                <ol>
                  {basics.slice(0, 6).map((l) => (
                    <li
                      key={l.slug}
                      className={`flex items-center gap-4 border-b border-border px-4 py-3 last:border-0 ${
                        !l.live ? "opacity-40" : ""
                      }`}
                    >
                      <span className="w-6 font-mono text-[12px] text-dim">{String(l.order).padStart(2, "0")}</span>
                      <span className="flex-1 text-[14.5px]">{l.frontmatter.title}</span>
                      <span
                        className={`label rounded-full border px-2 py-0.5 text-[9.5px] ${
                          !l.live ? "border-border text-dim" : "border-live-border text-live"
                        }`}
                      >
                        {l.live ? "live" : "soon"}
                      </span>
                    </li>
                  ))}
                </ol>
              </Panel>
            }
          />
          <Feature
            n={2}
            of={3}
            flip
            name="Labs"
            title="Break BTP on purpose."
            body="The first lab is a working model of a BTP landscape: global account, subaccount, destinations and the S/4HANA behind them. Remove one piece and see exactly what stops working, and why."
            href="/labs"
            cta="see labs"
            preview={
              <Upcoming label="First lab · upcoming">
                <Panel caption="fullstacksap.com/labs/btp-landscape">
                  <BtpLabPreview />
                </Panel>
              </Upcoming>
            }
          />
          <Feature
            n={3}
            of={3}
            name="Blog"
            title="Field notes from real projects."
            body="Things that were hard enough to write down: a CPI exception subprocess that handles nothing, a currency bug that only shows in Kuwaiti dinar, choosing between RAP and CAP."
            href="/blog"
            cta="read the blog"
            preview={
              <Panel caption="fullstacksap.com/blog" meta={`${posts.length} posts`}>
                <ul>
                  {posts.slice(0, 5).map((p) => (
                    <li key={p.slug} className="border-b border-border last:border-0">
                      <Link
                        href={`/blog/${p.slug}`}
                        className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-hover"
                      >
                        <span className="min-w-0 flex-1 truncate text-[14.5px]">{p.frontmatter.title}</span>
                        <span className="label hidden text-[10px] text-dim sm:block">
                          {p.frontmatter.tags?.[0]} · {dateText(p.frontmatter.date).slice(0, 7)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Panel>
            }
          />
        </div>
      </section>

      {/* ── Who writes this ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto flex max-w-300 flex-col gap-6 border-t border-border py-14 sm:flex-row sm:items-center">
          <Image
            src="/ariff.jpg"
            alt="Ariff Azman"
            width={72}
            height={72}
            className="size-18 shrink-0 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="mb-1 text-[17px]">
              Written by <span className="font-semibold">Ariff Azman</span>, an SAP integration and AI consultant in
              Kuala Lumpur.
            </p>
            <p className="text-[15px] text-muted-foreground">
              Freelance work, tutoring, or just a question about SAP? I&apos;m happy to talk.
            </p>
          </div>
          <Link
            href="/about"
            className={`${pill} shrink-0 border border-border text-foreground hover:border-foreground/40`}
          >
            About me →
          </Link>
        </div>
      </section>
    </main>
  );
}
