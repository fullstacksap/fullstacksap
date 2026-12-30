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

const linkClass = "text-[13.5px] text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
  return (
    <footer className="shell mt-32 md:mt-44">
      <div className="grid gap-x-10 gap-y-9 border-t border-border pt-10 pb-12 max-md:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="max-md:col-span-2">
          <p className="mb-2 flex items-center gap-2 text-[14.5px] font-semibold tracking-[-0.02em]">
            <BrandMark />
            <BrandName />
          </p>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-muted-foreground">
            Free, open-source SAP guides that start from the basics.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="mb-3 text-[13.5px] text-dim">{c.title}</p>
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

      <div className="flex flex-wrap justify-between gap-2 pb-8">
        <p className="label text-dim">
          © {new Date().getFullYear()} fullstackSAP ·{" "}
          <a href={`${REPO.home}/blob/main/LICENSE`} className="hover:text-foreground">
            Code MIT
          </a>{" "}
          ·{" "}
          <a href={`${REPO.home}/blob/main/content/LICENSE`} className="hover:text-foreground">
            Lessons CC BY 4.0
          </a>{" "}
          ·{" "}
          <Link href="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
        </p>
        <p className="label text-dim">Not affiliated with SAP SE</p>
      </div>
    </footer>
  );
}
