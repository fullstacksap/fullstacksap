import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";
import CodeBlock from "@/app/components/mdx/CodeBlock";

const CALLOUT = {
  tip: { label: "Tip", rule: "border-l-brand" },
  gotcha: { label: "Gotcha", rule: "border-l-amber-500" },
  "real-project": { label: "From a real project", rule: "border-l-foreground/40" },
} as const;

/** `<Callout type="tip|gotcha|real-project">` — one per screen of text at most. */
export function Callout({ type = "tip", children }: { type?: keyof typeof CALLOUT; children: ReactNode }) {
  const c = CALLOUT[type] ?? CALLOUT.tip;
  return (
    <aside className={`my-7 rounded-r-lg border border-l-[3px] border-border bg-card px-5 py-4 ${c.rule}`}>
      <p className="label mb-2 text-[10.5px] text-dim">{c.label}</p>
      <div className="callout-body text-[15.5px] leading-relaxed">{children}</div>
    </aside>
  );
}

/** `<Tcode title="ABAP Workbench">SE80</Tcode>` — a transaction code badge. */
export function Tcode({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <kbd
      title={title}
      aria-label={title ? `transaction ${String(children)}, ${title}` : undefined}
      className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-brand"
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
  pre: (props) => <CodeBlock {...props} />,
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
