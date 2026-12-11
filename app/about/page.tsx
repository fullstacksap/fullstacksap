import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Map, TerminalSquare, BadgeCheck, GitBranch } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import { CONTACT } from "@/lib/site";
import { SapMark } from "../components/home/SapMark";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Full Stack SAP is a free, open-source path into SAP development, built for and with the community.",
  path: "/about",
});

const REPO = "https://github.com/rffgrayson/sap-portfolio";

/* Layout follows The Odin Project's About page: intro, four "what to expect"
   blocks, an overview strip, origin + open source cards, then contact. */

const EXPECT = [
  {
    icon: Map,
    title: "A full roadmap into SAP",
    text: "A free, ordered curriculum that starts at what SAP is and builds up to ABAP, CAP, Fiori, integration and SAP Business AI. Wherever you start, you know what to learn next.",
  },
  {
    icon: TerminalSquare,
    title: "Learn by doing",
    text: "Hands-on steps run on your own laptop or on SAP's free trials, never on a company system. Every step names the free tool it uses.",
  },
  {
    icon: BadgeCheck,
    title: "Built from real projects",
    text: "Examples and gotchas come from real SAP project work, with no client names and no internal code. Each lesson says when it was last checked.",
  },
  {
    icon: GitBranch,
    title: "Open source and community driven",
    text: "Every lesson lives on GitHub. Fixing a mistake or writing a lesson helps the next person, and sharpens your own SAP and Git skills.",
  },
];

const h2 = "font-sans text-[clamp(24px,2.6vw,30px)] font-bold tracking-tight";
const card = "rounded-xl border border-border bg-card p-8 shadow-sm md:p-10";
const prose = "space-y-5 text-[16.5px] leading-[1.75] text-muted-foreground";
const link = "font-medium text-foreground underline underline-offset-4 hover:text-brand";
const button =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export default function AboutPage() {
  const planned = TRACKS.reduce((n, t) => n + getLessons(t.slug).length, 0);
  const stats = [
    { value: String(TRACKS.length), label: "Learning paths" },
    { value: String(planned), label: "Lessons planned" },
    { value: "2026", label: "Founded" },
  ];

  return (
    <main className="pt-28 md:pt-36">
      {/* ── Intro ── */}
      <section className="px-5 text-center md:px-8">
        <h1 className="font-sans text-[clamp(32px,4.4vw,48px)] font-bold tracking-tight">About Full Stack SAP</h1>
        <p className="mx-auto mt-6 max-w-3xl text-[18px] leading-[1.75] text-muted-foreground">
          Full Stack SAP is the resource we wish we&apos;d had when we started learning SAP. It&apos;s for people
          teaching themselves who still want a high-quality path, without an expensive course or access to a company
          system.
        </p>
      </section>

      {/* ── What you can expect ── */}
      <section className="px-5 pt-24 md:px-8">
        <h2 className={`${h2} text-center`}>What you can expect at Full Stack SAP</h2>
        <ul className="mx-auto mt-14 grid max-w-5xl gap-x-16 gap-y-16 md:grid-cols-2">
          {EXPECT.map(({ icon: Icon, title, text }) => (
            <li key={title} className="text-center">
              <span className="mx-auto mb-6 grid size-28 place-items-center rounded-full border border-border bg-card">
                <Icon aria-hidden strokeWidth={1.4} className="size-12 text-brand" />
              </span>
              <h3 className="mb-3 font-sans text-[20px] font-semibold tracking-tight">{title}</h3>
              <p className="mx-auto max-w-md text-[16px] leading-[1.7] text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Overview ── */}
      <section className="px-5 pt-24 md:px-8">
        <h2 className={`${h2} text-center`}>Overview of Full Stack SAP</h2>
        <dl className="mx-auto mt-10 grid max-w-4xl gap-10 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-sans text-[clamp(36px,4.4vw,52px)] font-bold tracking-tight text-brand">{s.value}</dd>
              <dt className="mt-1 text-[16px] text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Origin + open source ── */}
      <section className="mt-24 bg-secondary/60 px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className={card}>
            <h2 className={`${h2} mb-6`}>Origin of Full Stack SAP</h2>
            <div className={prose}>
              <p>
                Full Stack SAP is a free, open-source SAP development curriculum you can take entirely online. It
                exists because the material for learning SAP is spread across product docs, forum threads, paid
                courses and colleagues who are too busy to explain.
              </p>
              <p>
                <Link href="/team" className={link}>
                  Ariff Azman
                </Link>{" "}
                founded Full Stack SAP in 2026. It&apos;s built in the open so it can grow beyond one person, with a
                hands-on approach and lessons that are checked and dated, so the content stays current.
              </p>
            </div>
          </div>

          <div className={card}>
            <h2 className={`${h2} mb-6 flex items-center gap-3`}>
              <FaGithub aria-hidden className="size-8" />
              Open source
            </h2>
            <div className={prose}>
              <p>
                This website and every lesson are completely open source. Anyone can fix a bug, correct a tcode, add
                a free resource, or write a new lesson.
              </p>
              <p>
                Full Stack SAP gets better with every contribution. If you want to help, find out{" "}
                <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" className={link}>
                  how to contribute
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-2">
          <div aria-hidden className="mx-auto w-full max-w-sm">
            <SapMark lit />
          </div>
          <div className="text-center">
            <h2 className={h2}>Want to contact us?</h2>
            <p className="mx-auto mt-4 max-w-md text-[17px] leading-[1.7] text-muted-foreground">
              Ask questions and share ideas with the community on{" "}
              <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub
              </a>
              , or{" "}
              <a href={`mailto:${CONTACT.email}`} className={link}>
                send us an email
              </a>
              .
            </p>
            <a
              href={`${REPO}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} mt-8 border border-border bg-card text-foreground hover:border-foreground/40`}
            >
              <FaGithub aria-hidden className="size-4" />
              Open an issue
            </a>
          </div>
        </div>

        <div className="mt-24 text-center">
          <p className="mx-auto max-w-2xl text-[18px] leading-[1.7] text-muted-foreground">
            If you want to give back to the community, you can contribute to the lessons or support the project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`${REPO}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-primary text-primary-foreground hover:opacity-90`}
            >
              Contribute
            </a>
            <Link href="/support" className={`${button} bg-primary text-primary-foreground hover:opacity-90`}>
              Support us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
