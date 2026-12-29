import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/lib/mdx-components";

/** A short piece of markdown from a content file, with the same components as a lesson. */
export default function Md({ children }: { children: string }) {
  return <MDXRemote source={children} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />;
}
