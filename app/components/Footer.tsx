import Link from "next/link";

import { REPO } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BrandMark, BrandName } from "./Brand";
import PaperObject from "./PaperObject";

const STREET = ["guides", "business-ai", "cap", "certifications", "beyond-sap", "btp-admin", "pi-po", "labs", "practice"];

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

const linkClass = "text-[15px] text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden ">
      <div className="mx-auto grid max-w-316 gap-10 px-5 pt-14 pb-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="mb-2 flex items-center gap-2 font-heading text-[19px] font-extrabold tracking-tight">
            <BrandMark />
            <BrandName />
          </p>
          <p className="max-w-xs text-[15.5px] text-muted-foreground">
            Free, open-source SAP guides that start from the basics.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="mb-3 text-[15px] font-semibold">{c.title}</p>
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

      <div className="mx-auto flex max-w-316 flex-wrap justify-between gap-2 px-5 pb-6 md:px-8">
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

      {/* The whole street, standing on the name. */}
      <div aria-hidden className="reveal-rise pointer-events-none select-none">
        <div className="mx-auto -mb-[0.9vw] flex max-w-[1500px] items-end justify-center">
          {STREET.map((name, i) => (
            <PaperObject key={name} name={name} sizes="180px" className={cn("w-[11%] min-w-0 flex-1", i > 5 && "max-sm:hidden")} />
          ))}
        </div>
        <p className="-mb-[0.2em] text-center font-heading text-[clamp(60px,15.5vw,250px)] leading-none font-extrabold tracking-[-0.05em] text-wordmark">fullstackSAP</p>
      </div>
    </footer>
  );
}
