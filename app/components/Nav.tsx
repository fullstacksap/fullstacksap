"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Modules", href: "#modules" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["services", "modules", "certifications", "projects", "blog", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`fss-nav ${scrolled ? "scrolled" : ""}`}>
      <span className="fss-logo">
        fullstack<span className="accent">sap</span>
      </span>

      <div className="nav-pill">
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className={active === l.label.toLowerCase() ? "active" : ""}
          >
            {l.label}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">Hire me ↗</a>
    </nav>
  );
}
