import Link from "next/link";

export const metadata = {
  title: "Blog — fullstacksap",
  description: "SAP technical writing — ABAP Cloud, S/4HANA, CPI, and the stuff that doesn't make it into the official docs.",
};

export default function BlogPage() {
  return (
    <div className="fss-root">
      <nav className="fss-nav scrolled">
        <Link href="/" className="fss-logo">
          fullstack<span className="accent">SAP</span>
        </Link>
      </nav>

      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8rem 2.5rem 4rem", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "0.5rem" }}>
          04 — Writing
        </p>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, letterSpacing: "-1.5px", color: "var(--text)", marginBottom: "0.75rem" }}>
          From the blog
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "3rem", maxWidth: "480px" }}>
          SAP technical writing — ABAP Cloud, S/4HANA internals, CPI, and the stuff that doesn't make it into the official docs.
        </p>

        <div style={{ border: "0.5px dashed var(--border-hover)", borderRadius: "14px", padding: "3rem 2rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <p style={{ fontFamily: "Syne, sans-serif", fontSize: "16px", fontWeight: 700, color: "var(--text)" }}>
            Posts coming soon
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", maxWidth: "320px", lineHeight: 1.75 }}>
            Subscribe on Substack to get notified when the first post drops — no fluff, just SAP depth.
          </p>
          <a href="https://fullstacksap.substack.com" target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: "0.5rem" }}>
            Subscribe on Substack ↗
          </a>
          <a href="https://medium.com/fullstacksap" target="_blank" rel="noreferrer" className="btn-ghost">
            Follow on Medium ↗
          </a>
        </div>

        <Link href="/" style={{ marginTop: "3rem", fontSize: "12px", color: "var(--text-dim)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
          ← Back to home
        </Link>
      </div>
    </div>
  );
}