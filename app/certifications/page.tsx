import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Section from "../components/Section";
import { CERTS_CHECKED, getCertifications, TYPE_LABEL } from "@/lib/certifications";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SAP certification practice, for the new exam format",
  description: "SAP exams are practical now: tasks in a system, or a talk with an AI avatar. Practise both for free, with mock tasks, scenarios and original questions.",
  path: "/certifications",
  ownImage: true,
});

const TONES = ["sun", "sky", "mint", "lilac", "blue", "coral"];
const link = "text-foreground underline decoration-foreground/30 underline-offset-4";

export default function CertificationsPage() {
  const certs = getCertifications();
  const questions = certs.reduce((n, c) => n + c.questions.length, 0);
  const tasks = certs.reduce((n, c) => n + c.tasks.length, 0);
  return (
    <main className="pt-20">
      <JsonLd data={{ "@type": "ItemList", name: "SAP certification practice", itemListElement: certs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.code} ${c.title}`, url: absoluteUrl(`/certifications/${c.slug}`) })) }} />
      <Section
        h1
        id="certifications"
        eyebrow={`${certs.length} exams, ${tasks} tasks, ${questions} questions`}
        title="The exam has changed. So has the practice."
        intro={
          <>
            Since November 2025, SAP has been replacing multiple choice with practical exams. You{" "}
            <strong className="font-semibold">do tasks in a real system</strong>, or you{" "}
            <strong className="font-semibold">explain your solution to an AI avatar</strong>. The documentation is open, and so is AI.
            Learning answers by heart doesn&apos;t help any more.
          </>
        }
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/certifications/${c.slug}`} className={`tile ticket tone-${TONES[i % TONES.length]} h-full min-h-72 p-6 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none`}>
                <p className="text-[15px] font-semibold">{c.code}</p>
                <h2 className="mt-2 text-[27px] leading-[1.04] font-extrabold">{c.title}</h2>
                <p className="mt-3 mb-6 text-[15.5px] leading-snug opacity-90">
                  {TYPE_LABEL[c.type]}.{c.note && ` ${c.note.replace(/\.$/, "")}.`}
                </p>
                <p className="mt-auto grid grid-cols-2 gap-4 border-t-2 border-dashed border-current/30 pt-4 text-[15px]">
                  <span>
                    <span className="block font-heading text-[30px] leading-none font-extrabold">{c.pass}%</span> to pass
                  </span>
                  <span>
                    <span className="block font-heading text-[30px] leading-none font-extrabold">{c.hours} h</span> on the clock
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-10 text-[15.5px] leading-relaxed text-muted-foreground md:grid-cols-2">
          <div>
            <h2 className="mb-2 font-heading tracking-[-0.015em] text-[18.5px] font-bold text-foreground">How the new exams work</h2>
            <ul className="blog-ul">
              <li>Nobody watches you, and you may look things up. SAP says so in its <a className={link} href="https://learning.sap.com/helpcenter/certification-support/practical-exam-preparation" target="_blank" rel="noopener noreferrer">exam guide</a>.</li>
              <li>The type is fixed for each certification. You can&apos;t choose it.</li>
              <li>In a system exam, a script checks the result. In a scenario, an AI model rates what you say. If you don&apos;t want the avatar, you can hand in a video.</li>
              <li>A certificate is valid for 12 months. A short online test, with as many tries as you need, extends it.</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-2 font-heading tracking-[-0.015em] text-[18.5px] font-bold text-foreground">How to practise here</h2>
            <ol className="blog-ol">
              <li>Start with the questions. They show you what you don&apos;t know yet.</li>
              <li>Read the lesson behind each wrong answer.</li>
              <li>Do the tasks against the clock, or answer the scenarios out loud.</li>
              <li>Do the official learning journey. It&apos;s free, and it&apos;s what SAP builds the exam on.</li>
            </ol>
          </div>
        </div>
        <p className="mt-10 max-w-3xl border-t border-border pt-6 text-[14px] leading-relaxed text-dim">
          These are our own questions and tasks. None of them comes from a real exam, and we don&apos;t want any that do: sharing exam content breaks
          SAP&apos;s rules and can cost you your certificates. fullstackSAP isn&apos;t affiliated with SAP. Codes, types, times and pass scores were read on
          SAP&apos;s pages on {CERTS_CHECKED}. Check the official page before you book.
        </p>
      </Section>
    </main>
  );
}
