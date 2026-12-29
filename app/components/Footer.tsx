import Link from "next/link";

import { REPO } from "@/lib/site";
import { BrandMark, BrandName } from "./Brand";

/** Project-only footer: no personal links (those live on /about). */
const COLUMNS = [
  {
    title: "Learn",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "Practice", href: "/practice" },
      { label: "ABAP playground", href: "/practice/playground" },
      { label: "Certifications", href: "/certifications" },
      { label: "Labs", href: "/labs" },
      { label: "Your progress", href: "/progress" },
    ],
  },
  {
    title: "Look up",
    links: [
      { label: "Transaction codes", href: "/reference/tcodes" },
      { label: "Glossary", href: "/reference/glossary" },
      { label: "ABAP cheat sheet", href: "/reference/abap-cheat-sheet" },
      { label: "IDoc status codes", href: "/reference/idoc-status" },
      { label: "Is the trial back?", href: "/now" },
      { label: "Open-source tools", href: "/open-source" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Source on GitHub", href: REPO.home },
      { label: "Contribute", href: REPO.contributing },
      { label: "Report an issue", href: REPO.newIssue },
      { label: "Support us", href: "/support" },
      { label: "About", href: "/about" },
    ],
  },
];

const linkClass = "text-[14px] text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border">
      <div className="mx-auto grid max-w-300 gap-10 px-5 pt-14 pb-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="mb-2 flex items-center gap-2 font-mono text-[14px] font-extrabold tracking-tight">
            <BrandMark />
            <BrandName />
          </p>
          <p className="max-w-xs text-[14px] text-muted-foreground">
            Free, open-source SAP guides that start from the basics.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="label mb-3 text-dim">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith("/") ? (
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {l.label} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-300 flex-wrap justify-between gap-2 px-5 pb-6 md:px-8">
        <p className="label text-dim">
          © {new Date().getFullYear()} fullstackSAP ·{" "}
          <a href={`${REPO.home}/blob/main/LICENSE`} className="hover:text-foreground">
            Code MIT
          </a>{" "}
          ·{" "}
          <a href={`${REPO.home}/blob/main/content/LICENSE`} className="hover:text-foreground">
            Lessons CC BY 4.0
          </a>
        </p>
        <p className="label text-dim">Not affiliated with SAP SE</p>
      </div>

      <p
        aria-hidden
        className="reveal-rise pointer-events-none -mb-[0.22em] text-center font-mono text-[clamp(56px,13.5vw,200px)] leading-none font-extrabold tracking-[-0.06em] text-wordmark select-none"
      >
        fullstackSAP
      </p>
    </footer>
  );
}
