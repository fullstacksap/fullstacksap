import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import StartPanel from "./components/StartPanel";
import TrackGrid from "./components/TrackGrid";
import Section from "./components/Section";
import Upcoming from "./components/Upcoming";
import Feature from "./components/home/Feature";
import Panel from "./components/home/Panel";
import BtpLabPreview from "./components/home/BtpLabPreview";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";

export const metadata: Metadata = {
  title: { absolute: "Full Stack SAP — connecting the dots in SAP" },
  description:
    "Free, open-source SAP guides that start at what SAP is and build up to ABAP, CAP, integration and BTP, one lesson at a time.",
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
    { value: "RM0", label: "Price. No account" },
  ];

  return (
    <main>
      <Hero />

      {/* ── Stats ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-300 border-t border-border py-10">
          <dl className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-mono text-[clamp(30px,3.4vw,42px)] font-bold tracking-tight">{s.value}</dd>
                <dt className="label mt-1 text-[10px] text-dim">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Start where you are ── */}
      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-300 grid-cols-1 items-center gap-10 border-t border-border py-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="label mb-4 text-dim">What is Full Stack SAP?</p>
            <h2 className="mb-5 text-[clamp(26px,3.2vw,40px)] leading-[1.1] font-bold">One ordered path instead of fifty tabs.</h2>
            <div className="max-w-lg space-y-4 text-[16.5px] leading-relaxed text-muted-foreground">
              <p>
                SAP is the system big companies run on: sales, stock, purchasing and accounting in one place. Learning
                it usually means piecing things together from scattered docs, forum threads and busy colleagues.
              </p>
              <p>
                Here, every lesson assumes only the ones before it, and every hands-on step says which free tool to
                use. Examples come from real project work, with no client names and no internal code.
              </p>
            </div>
          </div>
          <StartPanel />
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

      {/* ── FAQ ── */}
      <Section id="faq" eyebrow="Questions" title="Before you start.">
        <Faq />
      </Section>

      {/* ── Final call to action ── */}
      <section className="px-5 pt-10 md:px-8">
        <div className="relative mx-auto max-w-300 overflow-hidden rounded-2xl border border-border bg-card px-6 py-16 text-center md:py-20">
          <div aria-hidden className="dot-field pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative">
            <h2 className="mx-auto mb-4 max-w-2xl text-[clamp(28px,4vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
              Start with lesson 01.
            </h2>
            <p className="mx-auto mb-8 max-w-md text-[16px] text-muted-foreground">
              {basics[0]?.frontmatter.title ?? "What SAP actually is"}. {basics[0]?.readingTime ?? 5} minutes, no
              account.
            </p>
            <Link href="/guides/sap-basics" className={`${pill} bg-foreground text-background hover:opacity-85`}>
              Start SAP Basics
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
