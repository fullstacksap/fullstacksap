import Link from "next/link";

const LINKS = [
  { label: "Guides", href: "/guides" },
  { label: "Labs", href: "/labs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const linkClass =
  "text-xs text-dim transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none";

export default function Footer() {
  return (
    <footer className="relative z-5 flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-5 md:px-10 md:py-6">
      <p className="text-xs text-dim">
        © {new Date().getFullYear()} fullstacksap.com · Muhammad Ariff Azman ·
        Kuala Lumpur, Malaysia
      </p>

      <nav aria-label="Footer">
        <ul className="flex gap-6">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://linkedin.com/in/aryff"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}