// app/components/BlogPanel.tsx
"use client";

export default function BlogPanel() {
  return (
    <div style={{ padding: "2rem 2.5rem 3rem", maxWidth: "800px", margin: "0 auto" }}>
      <p style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "0.5rem" }}>
        04 — Writing
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, letterSpacing: "-1px", color: "var(--text)", marginBottom: "0.75rem" }}>
        From the blog
      </h2>
      <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "3rem", maxWidth: "480px" }}>
        SAP technical writing — ABAP Cloud, S/4HANA internals, CPI, and the stuff that doesn't make it into the official docs.
      </p>

      {/* Coming soon */}
      <div style={{
        border: "0.5px dashed var(--border-hover)",
        borderRadius: "14px",
        padding: "3rem 2rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}>
        <p style={{ fontFamily: "Syne, sans-serif", fontSize: "16px", fontWeight: 700, color: "var(--text)" }}>
          Posts coming soon
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", maxWidth: "320px", lineHeight: 1.75 }}>
          Subscribe on Substack to get notified when the first post drops — no fluff, just SAP depth.
        </p>
        <a
          href="https://fullstacksap.substack.com"
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
          style={{ marginTop: "0.5rem" }}
        >
          Subscribe on Substack ↗
        </a>
        <a
          href="https://medium.com/fullstacksap"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          Follow on Medium ↗
        </a>
      </div>
    </div>
  );
}