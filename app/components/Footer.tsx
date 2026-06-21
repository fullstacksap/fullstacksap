import Link from "next/link";

export default function Footer() {
  return (
    <footer className="fss-footer reveal">
      <p className="footer-copy">
        © 2025 fullstacksap.com · Muhammad Ariff Azman · Kuala Lumpur, Malaysia
      </p>
      <div className="footer-links">
        <Link href="/blog">Blog</Link>
        <Link href="#projects">Projects</Link>
        <Link href="https://linkedin.com/in/aryff" target="_blank" rel="noreferrer">LinkedIn</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </footer>
  );
}