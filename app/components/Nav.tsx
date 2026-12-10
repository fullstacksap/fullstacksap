"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { FaGithub } from "react-icons/fa6";

const NAV_LINKS = [
  { label: "Guides", href: "/guides" },
  { label: "Labs", href: "/labs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-100 border-b border-transparent transition-colors duration-300",
        scrolled && "border-border bg-background/80 backdrop-blur-md"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-300 items-center gap-3 sm:gap-6 px-5 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-mono text-[14px] font-bold tracking-tight">
          <span aria-hidden className="size-2.5 bg-brand" />
          <span className="hidden sm:inline">fullstack</span>
          <span className="sm:hidden">fs</span>
          <span className="text-dim">/</span>sap
        </Link>

        <ul className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
          {NAV_LINKS.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-1.5 py-1.5 text-[13.5px] sm:px-3 sm:text-[14px] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    active && "text-foreground"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2">
        <a
          href="https://github.com/rffgrayson/sap-portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-2 rounded-full border border-border px-3.5 py-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground sm:inline-flex"
        >
          <FaGithub aria-hidden className="size-3.5" />
          Star on GitHub
        </a>
        <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
