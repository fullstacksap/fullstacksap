import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Glide from "../components/Glide";
import { Info, ListChecks, MessagesSquare, SquareTerminal } from "lucide-react";
import Panel from "../components/Panel";
import { cn } from "@/lib/utils";
import Section from "../components/Section";
import { CERTS_CHECKED, getCertifications, TYPE_LABEL } from "@/lib/certifications";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SAP certification practice, for the new exam format",
  description: "SAP exams are practical now: tasks in a system, or a talk with an AI avatar. Practise both for free, with mock tasks, scenarios and original questions.",
  path: "/certifications",
  ownImage: true,
});

const COLS = "grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[2.25rem_minmax(0,1fr)_11rem_10.5rem_6rem_2.5rem]";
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
        <div className="panel">
          <div aria-hidden className={cn("grid gap-x-6 border-b border-border px-5 py-2.5 text-[13px] text-dim max-lg:hidden", COLS)}>
            <span />
            <span>Exam</span>
            <span>How it works</span>
            <span>To practise here</span>
            <span>To pass</span>
            <span>Time</span>
          </div>
          <Glide className="p-1.5">
            <ul>
              {certs.map((c) => {
                const Icon = c.type === "system" ? SquareTerminal : MessagesSquare;
                return (
                  <li key={c.slug} data-tone={c.type === "system" ? "blue" : "amber"} className="border-b border-border last:border-0">
                    <Link data-row href={`/certifications/${c.slug}`} className={cn("row group items-center gap-x-4 gap-y-3 px-3.5 py-4 lg:gap-x-6", COLS)}>
                      <span aria-hidden className="tile max-lg:self-start">
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <h2 className="text-[16px] leading-snug text-pretty transition-colors group-hover:text-brand">{c.title}</h2>
                        <span className="mt-0.5 block text-[13.5px] text-dim">
                          <span className="font-mono text-[13px]">{c.code}</span>
                          {c.note && <span className="text-muted-foreground"> {c.note.replace(/\.$/, "")}.</span>}
                        </span>
                      </span>
                      <span className="chip justify-self-start max-lg:col-start-2">{TYPE_LABEL[c.type]}</span>
                      <span className="text-[14px] text-muted-foreground tabular-nums max-lg:hidden">
                        {c.tasks.length} {c.tasks.length === 1 ? "task" : "tasks"}, {c.questions.length} questions
                      </span>
                      <span className="flex items-center gap-2.5 text-[14px] tabular-nums max-lg:hidden">
                        <span aria-hidden className="h-1 w-10 overflow-hidden rounded-full bg-tone/18">
                          <span className="block h-full rounded-full bg-tone" style={{ width: `${c.pass}%` }} />
                        </span>
                        {c.pass}%
                      </span>
                      <span className="text-[14px] text-muted-foreground tabular-nums max-lg:hidden">{c.hours} h</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Glide>
        </div>
        <div className="mt-4 grid gap-4 text-[15px] leading-relaxed text-muted-foreground lg:grid-cols-2 [&_ol]:mb-0 [&_ul]:mb-0">
          <Panel title="How the new exams work" icon={<Info />} tone="blue">
            <div className="p-5">
              <ul className="blog-ul">
                <li>Nobody watches you, and you may look things up. SAP says so in its <a className={link} href="https://learning.sap.com/helpcenter/certification-support/practical-exam-preparation" target="_blank" rel="noopener noreferrer">exam guide</a>.</li>
                <li>The type is fixed for each certification. You can&apos;t choose it.</li>
                <li>In a system exam, a script checks the result. In a scenario, an AI model rates what you say. If you don&apos;t want the avatar, you can hand in a video.</li>
                <li>A certificate is valid for 12 months. A short online test, with as many tries as you need, extends it.</li>
              </ul>
            </div>
          </Panel>
          <Panel title="How to practise here" icon={<ListChecks />} tone="teal">
            <div className="p-5">
              <ol className="blog-ol">
                <li>Start with the questions. They show you what you don&apos;t know yet.</li>
                <li>Read the lesson behind each wrong answer.</li>
                <li>Do the tasks against the clock, or answer the scenarios out loud.</li>
                <li>Do the official learning journey. It&apos;s free, and it&apos;s what SAP builds the exam on.</li>
              </ol>
            </div>
          </Panel>
        </div>
        <p className="mt-10 max-w-3xl text-[13px] leading-relaxed text-dim">
          These are our own questions and tasks. None of them comes from a real exam, and we don&apos;t want any that do: sharing exam content breaks
          SAP&apos;s rules and can cost you your certificates. fullstackSAP isn&apos;t affiliated with SAP. Codes, types, times and pass scores were read on
          SAP&apos;s pages on {CERTS_CHECKED}. Check the official page before you book.
        </p>
      </Section>
    </main>
  );
}
