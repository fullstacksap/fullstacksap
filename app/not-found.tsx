import type { Metadata } from "next";
import Link from "next/link";
import Section from "./components/Section";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="pt-20">
      <Section
        h1
        id="not-found"
        wears="cap"
        eyebrow="404"
        title="No such street."
        intro="The van drove around twice. The page has moved, or it was never here. Press / to search the whole site."
        action={<Link href="/">Back to town</Link>}
      />
    </main>
  );
}
