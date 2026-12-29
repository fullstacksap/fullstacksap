import type { ReactNode } from "react";

/** Shared page section: one max width, one left edge, optional counter/eyebrow, heading and intro. */
export default function Section({
  id,
  eyebrow,
  title,
  h1 = false,
  intro,
  action,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: ReactNode;
  title?: string;
  /** The page's own heading. Exactly one section on each page sets it. */
  h1?: boolean;
  intro?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const Heading = h1 ? "h1" : "h2";
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`px-5 md:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-300 border-t border-border pt-14 pb-6">
        {(eyebrow || title || action) && (
          <header className="reveal mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="max-w-2xl">
              {eyebrow && <p className="label mb-4 text-dim">{eyebrow}</p>}
              {title && (
                <Heading id={`${id}-title`} className="text-[clamp(26px,3.2vw,40px)] leading-[1.1] font-bold">
                  {title}
                </Heading>
              )}
              {intro && <div className="mt-4 text-[16px] leading-relaxed text-muted-foreground">{intro}</div>}
            </div>
            {action}
          </header>
        )}
        {children && <div className="reveal">{children}</div>}
      </div>
    </section>
  );
}
