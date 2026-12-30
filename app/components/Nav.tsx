"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";
import SearchDialog from "./SearchDialog";
import ThemeToggle from "./ThemeToggle";
import { BrandMark, BrandName } from "./Brand";
import { useAccount } from "@/lib/account";

const MAIN = [
  { label: "Guides", href: "/guides", text: "Lessons, step by step" },
  { label: "Practice", href: "/practice", text: "Write ABAP in the browser" },
  { label: "Certify", href: "/certifications", text: "SAP's new exams" },
  { label: "Reference", href: "/reference", text: "Tcodes, words, syntax" },
  { label: "Labs", href: "/labs", text: "Break things on purpose" },
  { label: "Now", href: "/now", text: "Trials, events, news" },
  { label: "Blog", href: "/blog", text: "SAP, month by month" },
];
const MORE = [
  { label: "Your progress", href: "/progress" },
  { label: "Open source", href: "/open-source" },
  { label: "About", href: "/about" },
  { label: "Support us", href: "/support" },
  { label: "Sign in", href: "/sign-in" },
];

/** /now is active on /now and /now/…, not on /nowhere. */
const isIn = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

const focus = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Menu" className={cn("inline-flex size-9 items-center justify-center rounded-[9px] text-muted-foreground hover:text-foreground lg:hidden", focus)}>
        <Menu aria-hidden className="size-4" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-200 overflow-y-auto bg-background px-5 pb-10 outline-none md:px-8">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-14 items-center justify-between">
            <span className="flex items-center gap-2 text-[14.5px] font-semibold tracking-[-0.02em]">
              <BrandMark />
              <BrandName />
            </span>
            <Dialog.Close aria-label="Close" className={cn("inline-flex size-9 items-center justify-center rounded-[9px] text-muted-foreground hover:text-foreground", focus)}>
              <X aria-hidden className="size-4" />
            </Dialog.Close>
          </div>
          <nav aria-label="Menu">
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {MAIN.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isIn(pathname, l.href) ? "page" : undefined}
                    className={cn("flex items-baseline justify-between gap-4 py-3.5", focus)}
                  >
                    <span className={cn("text-[19px] font-medium tracking-[-0.02em]", isIn(pathname, l.href) && "text-brand")}>{l.label}</span>
                    <span className="text-right text-[14px] text-muted-foreground">{l.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1">
              {MORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className={cn("block py-2 text-[15.5px] text-muted-foreground hover:text-foreground", focus)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function Nav({ signIn }: { signIn: boolean }) {
  const pathname = usePathname();
  const account = useAccount();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-100 border-b border-transparent transition-colors duration-200", scrolled && "border-border bg-background/85 backdrop-blur-md")}>
      <nav aria-label="Main" className="shell flex h-14 items-center gap-3 sm:gap-6">
        <Link href="/" aria-label="fullstackSAP home" className={cn("flex h-10 shrink-0 items-center gap-2 rounded-md text-[14.5px] font-semibold tracking-[-0.02em]", focus)}>
          <BrandMark />
          <BrandName />
        </Link>

        <MotionConfig reducedMotion="user">
          <ul className="hidden items-center lg:flex">
            {MAIN.map((l) => {
              const active = isIn(pathname, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("relative block rounded-md px-2.5 py-1 text-[13.5px] text-muted-foreground transition-colors duration-(--dur-fast) hover:text-foreground", focus, active && "text-foreground")}
                  >
                    {/* One pill shared by all links: it slides to the page you open. */}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-0 rounded-[8px] bg-hover"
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

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <SearchDialog />
          <ThemeToggle />
          <Link
            href="/progress"
            className={cn("hidden h-8 items-center rounded-[8px] px-2.5 text-[13.5px] text-muted-foreground transition-colors hover:bg-hover hover:text-foreground lg:inline-flex", focus)}
          >
            My progress
          </Link>
          {signIn && (
            <Link href="/sign-in" className={cn("hidden h-8 items-center rounded-[8px] px-2.5 text-[13.5px] text-muted-foreground transition-colors hover:bg-hover hover:text-foreground lg:inline-flex", focus)}>
              {account.state === "in" ? "Account" : "Sign in"}
            </Link>
          )}
          <MobileMenu pathname={pathname} />
        </div>
      </nav>
    </header>
  );
}
