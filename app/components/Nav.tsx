"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { BrandMark, BrandName } from "./Brand";

const NAV_LINKS = [
  { label: "Guides", href: "/guides" },
  { label: "Practice", href: "/practice" },
  { label: "Certify", href: "/certifications" },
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
        <Link
          href="/"
          aria-label="fullstackSAP home"
          className="flex h-10 shrink-0 items-center gap-2 rounded-md font-mono text-[14px] font-extrabold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <BrandMark />
          <BrandName className="hidden sm:inline" />
        </Link>

        <MotionConfig reducedMotion="user">
        <ul className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
          {NAV_LINKS.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block rounded-md px-1.5 py-1.5 text-[13.5px] sm:px-3 sm:text-[14px] text-muted-foreground transition-colors duration-(--dur-fast) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    active && "text-foreground"
                  )}
                >
                  {/* One pill shared by all links: it slides to the page you open. */}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden
                      className="absolute inset-0 rounded-md border border-border bg-hover"
                      transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        </MotionConfig>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            href="/support"
            className="hidden rounded-full px-3 py-1.5 text-[14px] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:block"
          >
            Support us
          </Link>
          <ThemeToggle />
          <Link
            href="/sign-in"
            className="hidden h-9 items-center rounded-full bg-foreground px-4 font-mono text-[12.5px] text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
          >
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}
