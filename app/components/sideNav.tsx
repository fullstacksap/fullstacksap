"use client";

import { useEffect, useState } from "react";

const SIDE_NAV = [
  { label: "Home", id: "home" },
  { label: "Services", id: "services" },
  { label: "Certifications", id: "certifications" },
  { label: "FAQ", id: "contact" },
];

export default function SideNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = SIDE_NAV
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="side-nav" aria-label="Page sections">
      {SIDE_NAV.map((l) => (
        <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}