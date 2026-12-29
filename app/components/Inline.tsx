import { Fragment } from "react";

/** One line of text with `code`, **bold** and *italic*, for client components that can't render MDX. */
export default function Inline({ children }: { children: string }) {
  return children.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("`")) return <code key={i} className="blog-inline-code">{part.slice(1, -1)}</code>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
