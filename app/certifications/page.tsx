import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Glide from "../components/Glide";
import Section from "../components/Section";
import { CERTS_CHECKED, getCertifications, TYPE_LABEL } from "@/lib/certifications";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SAP certification practice, for the new exam format",
  description: "SAP exams are practical now: tasks in a system, or a talk with an AI avatar. Practise both for free, with mock tasks, scenarios and original questions.",
  path: "/certifications",
  ownImage: true,
});

const link = "text-foreground underline decoration-foreground/30 underline-offset-4";

export default function CertificationsPage() {
  const certs = getCertifications();
  const questions = certs.reduce((n, c) => n + c.questions.length, 0);
  const tasks = certs.reduce((n, c) => n + c.tasks.length, 0);
  return (
    <main>
      <JsonLd data={{ "@type": "ItemList", name: "SAP certification practice", itemListElement: certs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.code} ${c.title}`, url: absoluteUrl(`/certifications/${c.slug}`) })) }} />
      <Section
        h1
        id="certifications"
        eyebrow={`${certs.length} exams, ${tasks} tasks, ${questions} questions`}
        title="The exam has changed. So has the practice."
        intro={
          <>
            Since November 2025, SAP has been replacing multiple choice with practical exams. You{" "}
            <strong className="font-medium text-foreground">do tasks in a real system</strong>, or you{" "}
            <strong className="font-medium text-foreground">explain your solution to an AI avatar</strong>. The documentation is open, and so is AI.
            Learning answers by heart doesn&apos;t help any more.
          </>
        }
      >
        <Glide className="-mx-3 md:-mx-4">
          <ul>
            {certs.map((c) => (
              <li key={c.slug} className="border-b border-border last:border-0">
                <Link data-row href={`/certifications/${c.slug}`} className="row grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 px-3 py-4 md:grid-cols-[7.5rem_18rem_minmax(0,1fr)_auto] md:px-4">
                  <span className="font-mono text-[13px] text-dim max-md:hidden">{c.code}</span>
                  <h2 className="text-[15px]">{c.title}</h2>
                  <span className="text-[14.5px] leading-normal text-pretty text-muted-foreground max-md:col-span-2 max-md:row-start-2">
                    {TYPE_LABEL[c.type]}.{c.note && ` ${c.note.replace(/\.$/, "")}.`}
                  </span>
                  <span className="text-right text-[13px] whitespace-nowrap text-dim tabular-nums">
                    {c.hours} h, {c.pass}% to pass
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Glide>
        <div className="mt-20 grid gap-x-20 gap-y-12 text-[14.5px] leading-relaxed text-muted-foreground md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-[15px] text-foreground">How the new exams work</h2>
            <ul className="blog-ul">
              <li>Nobody watches you, and you may look things up. SAP says so in its <a className={link} href="https://learning.sap.com/helpcenter/certification-support/practical-exam-preparation" target="_blank" rel="noopener noreferrer">exam guide</a>.</li>
              <li>The type is fixed for each certification. You can&apos;t choose it.</li>
              <li>In a system exam, a script checks the result. In a scenario, an AI model rates what you say. If you don&apos;t want the avatar, you can hand in a video.</li>
              <li>A certificate is valid for 12 months. A short online test, with as many tries as you need, extends it.</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-[15px] text-foreground">How to practise here</h2>
            <ol className="blog-ol">
              <li>Start with the questions. They show you what you don&apos;t know yet.</li>
              <li>Read the lesson behind each wrong answer.</li>
              <li>Do the tasks against the clock, or answer the scenarios out loud.</li>
              <li>Do the official learning journey. It&apos;s free, and it&apos;s what SAP builds the exam on.</li>
            </ol>
          </div>
        </div>
        <p className="mt-16 max-w-2xl text-[13px] leading-relaxed text-dim">
          These are our own questions and tasks. None of them comes from a real exam, and we don&apos;t want any that do: sharing exam content breaks
          SAP&apos;s rules and can cost you your certificates. fullstackSAP isn&apos;t affiliated with SAP. Codes, types, times and pass scores were read on
          SAP&apos;s pages on {CERTS_CHECKED}. Check the official page before you book.
        </p>
      </Section>
    </main>
  );
}
