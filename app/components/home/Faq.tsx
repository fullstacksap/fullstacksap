import { REPO_URL } from "@/lib/site";
import type { ReactNode } from "react";

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Do I need access to an SAP system?",
    a: "Not to start. SAP Basics needs no install, and CAP and Fiori run on your own laptop. The BTP and ABAP environment trials have been offline since November 2026, and SAP discontinued the ABAP Cloud Developer Trial (the Docker one) on 17 November 2026. Lessons that need a trial say which one, and open when it's back.",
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
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="font-mono text-brand transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">{a}</div>
          </details>
        </li>
      ))}
    </ul>
  );
}
