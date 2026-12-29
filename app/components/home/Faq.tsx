import { REPO_URL } from "@/lib/site";
import type { ReactNode } from "react";

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Do I need access to an SAP system?",
    a: "Not to start. ABAP runs on this page. SAP Basics needs no install, and CAP and Fiori run on your own laptop. SAP took its BTP and ABAP trials offline in November 2026 and says they return in 2027, with new accounts: old ones aren't restored. Lessons that need a real SAP system say so.",
  },
  {
    q: "Why learn PI/PO if it's being replaced?",
    a: "Because 2027 ends mainstream maintenance, not PI/PO itself. Systems keep running, extended maintenance goes to 2030, and every migration to Integration Suite starts with someone reading the old interfaces.",
  },
  {
    q: "How is this different from SAP Learning?",
    a: "SAP Learning is the official source, and the lessons here link to it. This site adds one ordered path across products, with the gotchas you only meet on real projects.",
  },
  {
    q: "Can I contribute?",
    a: (
      <>
        Yes. Found a mistake or want a topic covered? Open an issue or a pull request on{" "}
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline decoration-foreground/30 underline-offset-4"
        >
          GitHub
        </a>
        .
      </>
    ),
  },
];

export default function Faq() {
  return (
    <ul className="border-t border-border">
      {QUESTIONS.map(({ q, a }) => (
        <li key={q} className="border-b border-border">
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-[clamp(19px,2vw,25px)] font-bold tracking-[-0.015em] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-[22px] leading-none text-brand transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 max-w-3xl text-[17px] leading-relaxed text-muted-foreground">{a}</div>
          </details>
        </li>
      ))}
    </ul>
  );
}
