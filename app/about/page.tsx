import type { Metadata } from "next";
import Link from "next/link";
import { Map, TerminalSquare, BadgeCheck, GitBranch } from "lucide-react";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full Stack SAP is a free, open-source path into SAP development, built for and with the community.",
  alternates: { canonical: "/about" },
};

const REPO = "https://github.com/rffgrayson/sap-portfolio";

const EXPECT = [
  {
    icon: Map,
    title: "An ordered path into SAP",
    text: "Start with what SAP is and how a company runs on it, then move through ABAP, CAP, Fiori, integration and SAP Business AI. Every lesson assumes only the ones before it, so you always know what to learn next.",
  },
  {
    icon: TerminalSquare,
    title: "Learn by doing, for free",
    text: "Lessons have hands-on steps you can run without a company system: on your own laptop or on SAP's free trials. Each step names the free tool it uses.",
  },
  {
    icon: BadgeCheck,
    title: "Honest about what works",
    text: "Examples come from real SAP project work, with no client names and no internal code. Each lesson says when it was last checked, and says so when a free trial isn't available.",
  },
  {
    icon: GitBranch,
    title: "Open source and community driven",
    text: "The site and every lesson live on GitHub. Spot a mistake, suggest a topic or write a lesson yourself, and help the next person who's starting out.",
  },
];

const h2 = "mb-6 text-[clamp(24px,3vw,34px)] leading-[1.15] font-bold";
const body = "space-y-4 text-[17px] leading-[1.75] text-prose";
const link = "text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground";
const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-5 font-mono text-[13.5px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export default function AboutPage() {
  const live = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
  const planned = TRACKS.reduce((n, t) => n + getLessons(t.slug).length, 0);
  const stats = [
    { value: String(live), label: "Lessons live" },
    { value: String(planned), label: "Lessons planned" },
    { value: String(TRACKS.length), label: "Learning paths" },
    { value: "2026", label: "Founded" },
  ];

  return (
    <main className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-3xl">
        {/* ── Intro ── */}
        <p className="label mb-5 text-dim">About</p>
        <h1 className="mb-6 text-[clamp(34px,5vw,56px)] leading-[1.04] font-extrabold tracking-[-0.04em]">
          About Full Stack SAP
        </h1>
        <p className="text-[19px] leading-[1.7] text-muted-foreground">
          Full Stack SAP is the resource we wish we&apos;d had when we started learning SAP: one free, ordered path
          for people teaching themselves, without an expensive course or access to a company system.
        </p>

        {/* ── What you can expect ── */}
        <section className="mt-20">
          <h2 className={h2}>What you can expect</h2>
          <ul className="space-y-10">
            {EXPECT.map(({ icon: Icon, title, text }) => (
              <li key={title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-5">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-card">
                  <Icon aria-hidden className="size-5 text-brand" />
                </span>
                <div>
                  <h3 className="mb-2 text-[19px] font-bold">{title}</h3>
                  <p className="text-[16.5px] leading-[1.7] text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Overview ── */}
        <section className="mt-20">
          <h2 className={h2}>Overview</h2>
          <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-mono text-[clamp(28px,3.4vw,40px)] font-bold tracking-tight">{s.value}</dd>
                <dt className="label mt-1 text-[10px] text-dim">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Origin ── */}
        <section className="mt-20">
          <h2 className={h2}>Where it started</h2>
          <div className={body}>
            <p>
              SAP runs a large share of the world&apos;s big companies, yet learning to build on it is still hard to
              do on your own. The material exists, but it&apos;s spread across product docs, forum threads, paid
              courses and colleagues who are too busy to explain.
            </p>
            <p>
              Full Stack SAP was started in 2026 by{" "}
              <a href={CONTACT.portfolio} target="_blank" rel="noopener noreferrer" className={link}>
                Ariff Azman
              </a>
              , an SAP integration and AI consultant in Malaysia, to put that path in one place, in order, for free.
              It&apos;s built in the open so it can grow beyond one person.
            </p>
          </div>
        </section>

        {/* ── Open source ── */}
        <section className="mt-20">
          <h2 className={h2}>Open source</h2>
          <div className={body}>
            <p>
              The website and every lesson are open source on{" "}
              <a href={REPO} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub
              </a>
              . Lessons are plain MDX files, so you don&apos;t need to know the codebase to help.
            </p>
            <p>
              You can fix a mistake, correct a tcode, add a free resource, suggest a topic, or write a whole lesson.
              Every contribution makes the path better for the next person who&apos;s starting out.
            </p>
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="mt-20 rounded-2xl border border-border bg-card p-8 md:p-10">
          <h2 className={h2}>Want to contact us?</h2>
          <div className={`${body} mb-8`}>
            <p>
              The best place for questions, mistakes and ideas is{" "}
              <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub Issues
              </a>
              , where everyone can see the answer. For anything else, email{" "}
              <a href={`mailto:${CONTACT.email}`} className={link}>
                {CONTACT.email}
              </a>
              .
            </p>
            <p>If the site helped you, you can help keep it going.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${REPO}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} bg-foreground text-background hover:opacity-85`}
            >
              Contribute
            </a>
            <Link href="/support" className={`${pill} border border-border text-foreground hover:border-foreground/40`}>
              Support us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
