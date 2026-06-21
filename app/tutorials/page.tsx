import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tutorials | Ariff Azman",
  description: "Tutorials are coming soon.",
};

export default function TutorialsPage() {
  return (
    <main className="construction-page">
      <img
        src="/under-construction.png"
        alt="Under construction"
        className="construction-gif construction-gif-light"
      />
      <img
        src="/under-construction-white.png"
        alt="Under construction"
        className="construction-gif construction-gif-dark"
      />
      <p className="construction-message">
        Tutorials are still being built. Check back soon.
      </p>
      <Link href="/" className="construction-back-link">
        ← Back to home
      </Link>
    </main>
  );
}