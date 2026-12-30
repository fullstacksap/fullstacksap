import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Section from "../components/Section";
import { quietButton } from "../components/practice/bits";
import { getLessons } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import { CONTACT, REPO } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "fullstackSAP is a free, open-source path into SAP development, built for and with the community.",
  path: "/about",
});


/* Same parts as The Odin Project's About page: intro, what to expect, overview, origin, open source, contact. */

const EXPECT = [
  {
    title: "A full roadmap into SAP",
    text: "A free, ordered curriculum that starts at what SAP is and builds up to ABAP, CAP, Fiori, integration and SAP Business AI. Wherever you start, you know what to learn next.",
  },
  {
    title: "Learn by doing",
    text: "Hands-on steps run on your own laptop or on SAP's free trials, never on a company system. Every step names the free tool it uses.",
  },
  {
    title: "Built from real projects",
    text: "Examples and gotchas come from real SAP project work, with no client names and no internal code. Each lesson says when it was last checked.",
  },
  {
    title: "Open source and community driven",
    text: "Every lesson lives on GitHub. Fixing a mistake or writing a lesson helps the next person, and sharpens your own SAP and Git skills.",
  },
];

const link = "text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground";
const prose = "max-w-xl space-y-4 text-[15px] leading-relaxed text-pretty text-muted-foreground";

export default function AboutPage() {
  const planned = TRACKS.reduce((n, t) => n + getLessons(t.slug).length, 0);
  const stats = [
    { value: String(TRACKS.length), label: "learning paths" },
    { value: String(planned), label: "lessons planned" },
    { value: "2026", label: "founded" },
  ];

  return (
    <main>
      <Section
        h1
        id="about"
        title="About fullstackSAP"
        intro="The resource we wish we'd had when we started learning SAP. It's for people teaching themselves who still want a high-quality path, without an expensive course or access to a company system."
      >
        <dl className="flex flex-wrap gap-x-16 gap-y-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-[14px] text-muted-foreground">{s.label}</dt>
              <dd className="font-mono text-[30px] leading-tight tracking-[-0.045em]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="expect" title="What you can expect.">
        <ul className="grid gap-x-20 gap-y-10 md:grid-cols-2">
          {EXPECT.map(({ title, text }) => (
            <li key={title} className="border-t border-border pt-5">
              <h3 className="text-[15px]">{title}</h3>
              <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-pretty text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="origin" title="Origin.">
        <div className={prose}>
          <p>
            fullstackSAP is a free, open-source SAP development curriculum you can take entirely online. It exists
            because the material for learning SAP is spread across product docs, forum threads, paid courses and
            colleagues who are too busy to explain.
          </p>
          <p>
            <Link href="/team" className={link}>
              Ariff Azman
            </Link>{" "}
            founded fullstackSAP in 2026. It&apos;s built in the open so it can grow beyond one person, with a hands-on
            approach and lessons that are checked and dated, so the content stays current.
          </p>
        </div>
      </Section>

      <Section id="open-source" title="Open source.">
        <div className={prose}>
          <p>
            This website and every lesson are completely open source. Anyone can fix a bug, correct a tcode, add a free
            resource, or write a new lesson. If you want to help, find out{" "}
            <a href={REPO.contributing} target="_blank" rel="noopener noreferrer" className={link}>
              how to contribute
            </a>
            .
          </p>
        </div>
      </Section>

      <Section id="contact" title="Contact.">
        <div className={prose}>
          <p>
            Ask questions and share ideas with the community on{" "}
            <a href={REPO.discussions} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
            , or{" "}
            <a href={`mailto:${CONTACT.email}`} className={link}>
              send us an email
            </a>
            .
          </p>
          <a href={REPO.newIssue} target="_blank" rel="noopener noreferrer" className={quietButton}>
            Open an issue
          </a>
          <p>
            You can also{" "}
            <Link href="/support" className={link}>
              support the project
            </Link>
            .
          </p>
        </div>
      </Section>
    </main>
  );
}
