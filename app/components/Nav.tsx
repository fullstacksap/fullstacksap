"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "Tutorials", href: "/tutorials" },
  { label: "Blog",      href: "/blog" },
  { label: "Contact",   href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className={`fss-nav ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="fss-logo">
        fullstack<span className="accent">SAP</span>
      </Link>

      <div className="nav-pill">
        {NAV_LINKS.map((l) => (
          <Link key={l.label} href={l.href} className={isActive(l.href) ? "active" : ""}>
            {l.label}
          </Link>
        ))}
      </div>

      <div className="nav-right">
        <ThemeToggle />
        <Link href="/contact" className="nav-cta">Hire me ↗</Link>
      </div>
    </nav>
  );
}