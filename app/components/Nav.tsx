"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Labs", href: "/labs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-100 border-b border-transparent transition-colors duration-300",
        scrolled && "border-border bg-background/75 backdrop-blur-md"
      )}
    >
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 md:py-5"
      >
        <Link
          href="/"
          className="shrink-0 font-heading text-[15px] font-bold tracking-wide"
        >
          FS<span className="text-brand">SAP</span>
        </Link>

        <ul className="flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-white/4 p-1 [scrollbar-width:none]">
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-4",
                    active && "bg-white/10 text-foreground"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_2px_var(--primary)]"
                    />
                  )}
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* keeps the pill centred on desktop; intentionally no Hire me / Contact button */}
        <span aria-hidden className="hidden md:block" />
      </nav>
    </header>
  );
}