import type { Metadata } from "next";
import Link from "next/link";
import Section from "./components/Section";
import { quietButton } from "./components/practice/bits";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main>
      <Section
        h1
        id="not-found"
        eyebrow="404"
        title="This page does not exist."
        intro="It has moved, or it was never here. Press / to search the whole site."
        action={
          <Link href="/" className={quietButton}>
            Start page
          </Link>
        }
      />
    </main>
  );
}
