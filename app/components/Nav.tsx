"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Services",       href: "#services" },
  { label: "Certifications", href: "#certifications" },
  { label: "Tutorials",       href: "#projects" },
  { label: "Blog",           href: "/blog" },
];

export default function Nav() {
  const [active, setActive]     = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["services", "certifications", "projects"];
    const io = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { threshold: 0.4 }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`fss-nav ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="fss-logo">
        fullstack<span className="accent">SAP</span>
      </Link>

      <div className="nav-pill">
        {NAV_LINKS.map((l) => (
          <Link key={l.label} href={l.href} className={active === l.label.toLowerCase() ? "active" : ""}>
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