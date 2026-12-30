import { REPO_URL } from "@/lib/site";
import type { ReactNode } from "react";
import { Plus } from "lucide-react";

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Do I need access to an SAP system?",
    a: "Not to start. ABAP runs on this page. SAP Basics needs no install, and CAP and Fiori run on your own laptop. SAP took its BTP and ABAP trials offline in November 2026 and says they return in 2027, with new accounts: old ones aren't restored. Lessons that need a real SAP system say so.",
  },
  {
    q: "Is it for on-premise, RISE or GROW?",
    a: "All three. Most skills carry over: ABAP, CDS, CAP, Fiori and integration. What changes is how much of the system you may touch. Every path says where it fits, and the GROW path covers what's different in the public cloud.",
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
    <ul className="panel">
      {QUESTIONS.map(({ q, a }) => (
        <li key={q} className="border-b border-border last:border-0">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4.5 text-[15.5px] transition-colors hover:bg-hover font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              {q}
              <Plus aria-hidden className="size-4 shrink-0 text-brand transition-transform duration-(--dur-base) ease-(--ease-out) group-open:rotate-45" />
            </summary>
            <div className="max-w-3xl px-5 pb-6 text-[15px] leading-relaxed text-pretty text-muted-foreground">{a}</div>
          </details>
        </li>
      ))}
    </ul>
  );
}
