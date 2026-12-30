import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";
import CodeBlock from "@/app/components/mdx/CodeBlock";

const CALLOUT = {
  tip: { label: "Tip", colour: "text-live" },
  gotcha: { label: "Gotcha", colour: "text-warn" },
  "real-project": { label: "From a real project", colour: "text-brand" },
} as const;

/** `<Callout type="tip|gotcha|real-project">` — one per screen of text at most. */
export function Callout({ type = "tip", children }: { type?: keyof typeof CALLOUT; children: ReactNode }) {
  const c = CALLOUT[type] ?? CALLOUT.tip;
  return (
    <aside className="surface my-8 px-5 py-5 md:px-6">
      <p className={`mb-1.5 text-[13px] font-medium ${c.colour}`}>{c.label}</p>
      <div className="callout-body text-[15px] leading-relaxed">{children}</div>
    </aside>
  );
}

/** `<Tcode title="ABAP Workbench">SE80</Tcode>` — a transaction code badge. */
export function Tcode({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <kbd
      title={title}
      aria-label={title ? `transaction ${String(children)}, ${title}` : undefined}
      className="rounded-[5px] bg-(--code-bg) px-[0.35em] py-[0.1em] font-mono text-[0.875em] text-foreground"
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
