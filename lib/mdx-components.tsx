import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Classnames are deliberately plain — style these in your existing globals.css
// rather than hardcoding a design system here, so posts inherit your
// manga/dracula theme variables instead of fighting them.
export const mdxComponents: MDXComponents = {
  h1: (props) => <h1 className="blog-h1" {...props} />,
  h2: (props) => <h2 className="blog-h2" {...props} />,
  h3: (props) => <h3 className="blog-h3" {...props} />,
  p: (props) => <p className="blog-p" {...props} />,
  ul: (props) => <ul className="blog-ul" {...props} />,
  ol: (props) => <ol className="blog-ol" {...props} />,
  blockquote: (props) => <blockquote className="blog-blockquote" {...props} />,
  code: (props) => <code className="blog-inline-code" {...props} />,
  pre: (props) => <pre className="blog-code-block" {...props} />,
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-link-external"
          {...props}
        >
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
