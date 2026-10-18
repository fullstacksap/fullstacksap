import type { ReactNode } from "react";

const mono = "font-mono uppercase tracking-[0.14em]";

/**
 * Every home-page section sits in this wrapper so they all share the hero's
 * left edge (the dashed guide line) and the same max width.
 */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  action,
  children,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className="relative z-5 border-t border-border px-5 py-16 md:px-10"
    >
      <div className="mx-auto w-full max-w-350">
        {(eyebrow || title || action) && (
          <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className={`mb-2 text-[10px] text-brand ${mono}`}>{eyebrow}</p>
              )}
              {title && (
                <h2
                  id={`${id}-title`}
                  className="text-[clamp(26px,3.4vw,38px)] leading-tight font-extrabold tracking-[-0.02em]"
                >
                  {title}
                </h2>
              )}
              {intro && <p className="mt-3 text-muted-foreground">{intro}</p>}
            </div>
            {action}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
