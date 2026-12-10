import Link from "next/link";
import { CONTACT, SOCIALS } from "@/lib/site";
import SocialIcon from "./SocialIcon";

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "SAP Basics", href: "/guides/sap-basics" },
      { label: "Labs", href: "/labs" },
      { label: "Blog", href: "/blog" },
      { label: "RSS", href: "/blog/rss.xml" },
    ],
  },
  {
    title: "Ariff",
    links: [
      { label: "About", href: "/about" },
      { label: "Book a call", href: CONTACT.cal },
      { label: "Email", href: `mailto:${CONTACT.email}` },
    ],
  },
  { title: "Elsewhere", links: SOCIALS },
];

const linkClass = "text-[14px] text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border">
      <div className="mx-auto grid max-w-300 gap-10 px-5 pt-14 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="mb-2 font-mono text-[14px] font-bold">fullstack/sap</p>
          <p className="max-w-xs text-[14px] text-muted-foreground">
            Free SAP guides that start from the basics. Written in Petaling Jaya, Malaysia.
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
                      className={`${linkClass} ${c.title === "Elsewhere" ? "inline-flex items-center gap-2" : ""}`}
                    >
                      {c.title === "Elsewhere" && <SocialIcon label={l.label} />}
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-300 flex-wrap justify-between gap-2 px-5 pb-6 md:px-8">
        <p className="label text-dim">© {new Date().getFullYear()} Muhammad Ariff Azman</p>
        <p className="label text-dim">Not affiliated with SAP SE</p>
      </div>

      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center font-mono text-[clamp(56px,13.5vw,200px)] leading-none font-extrabold tracking-[-0.06em] text-wordmark select-none"
      >
        FULLSTACK·SAP
      </p>
    </footer>
  );
}
