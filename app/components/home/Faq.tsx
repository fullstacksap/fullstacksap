import Link from "next/link";
import type { ReactNode } from "react";

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Is it really free?",
    a: (
      <>
        Yes. Every lesson, no account, no paywall. The site itself is open source on{" "}
        <a
          href="https://github.com/rffgrayson/sap-portfolio"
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
  {
    q: "Do I need access to an SAP system?",
    a: "Not to start. SAP Basics needs nothing, and CAP and Fiori run on your own laptop. ABAP and BTP lessons use SAP's free trials. As of December 2026 the BTP trial is offline, so those lessons open when it's back, and each one says which free system it uses.",
  },
  {
    q: "Who is it for?",
    a: "People with no SAP background who want to become SAP developers, and developers moving from classic ABAP to ABAP Cloud, CAP and BTP.",
  },
  {
    q: "How is this different from SAP Learning?",
    a: "SAP Learning is the official source, and the lessons here link to it. This site adds one ordered path across products, with the gotchas you only meet on real projects.",
  },
  {
    q: "Can I contribute?",
    a: "Yes. Found a mistake or want a topic covered? Open an issue or a pull request on GitHub.",
  },
  {
    q: "Can I work with you?",
    a: (
      <>
        I take freelance and contract SAP work, and I tutor. See{" "}
        <Link href="/about" className="text-foreground underline decoration-foreground/30 underline-offset-4">
          About
        </Link>{" "}
        for what I do and how to book a call.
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
