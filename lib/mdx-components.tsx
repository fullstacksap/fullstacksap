import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";
import CodeBlock from "@/app/components/mdx/CodeBlock";

const CALLOUT = {
  tip: { label: "Tip", tone: "tone-mint" },
  gotcha: { label: "Gotcha", tone: "tone-coral" },
  "real-project": { label: "From a real project", tone: "tone-sun" },
} as const;

/** `<Callout type="tip|gotcha|real-project">` — one per screen of text at most. */
export function Callout({ type = "tip", children }: { type?: keyof typeof CALLOUT; children: ReactNode }) {
  const c = CALLOUT[type] ?? CALLOUT.tip;
  return (
    <aside className={`${c.tone} my-8 rounded-[20px] bg-[color-mix(in_oklab,var(--tone)_18%,var(--card))] px-5 pt-5 pb-5 md:px-6`}>
      <p className="mb-2 inline-block rounded-lg bg-tone px-2.5 py-1 text-[14px] leading-none font-semibold text-on-tone">{c.label}</p>
      <div className="callout-body text-[16px] leading-relaxed">{children}</div>
    </aside>
  );
}

/** `<Tcode title="ABAP Workbench">SE80</Tcode>` — a transaction code badge. */
export function Tcode({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <kbd
      title={title}
      aria-label={title ? `transaction ${String(children)}, ${title}` : undefined}
      className="rounded-md border border-b-2 border-border bg-card px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-brand"
    >
      {children}
    </kbd>
  );
}

export const mdxComponents: MDXComponents = {
  h1: (props) => <h1 className="blog-h1" {...props} />,
  h2: (props) => <h2 className="blog-h2" {...props} />,
  h3: (props) => <h3 className="blog-h3" {...props} />,
  p: (props) => <p className="blog-p" {...props} />,
  ul: (props) => <ul className="blog-ul" {...props} />,
  ol: (props) => <ol className="blog-ol" {...props} />,
  blockquote: (props) => <blockquote className="blog-blockquote" {...props} />,
  code: (props) => <code className="blog-inline-code" {...props} />,
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  // Wide tables scroll inside their own box instead of pushing the page sideways on phones.
  table: (props) => (
    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
  Callout,
  Tcode,
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="blog-link-external" {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? "#"} className="blog-link" {...props}>
        {children}
      </Link>
    );
  },
};
