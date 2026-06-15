import Link from "next/link";

export const metadata = {
  title: "Contact — fullstacksap",
  description: "Get in touch with Ariff — SAP consultant based in Kuala Lumpur.",
};

export default function ContactPage() {
  return (
    <div className="fss-root">
      <nav className="fss-nav scrolled">
        <Link href="/" className="fss-logo">
          fullstack<span className="accent">SAP</span>
        </Link>
      </nav>

      <div style={{ minHeight: "100vh", padding: "8rem 2.5rem 4rem", maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "0.5rem" }}>
          05 — Contact
        </p>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, letterSpacing: "-1.5px", color: "var(--text)", marginBottom: "3rem" }}>
          Let's work together
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "2rem", alignItems: "start" }}>
          {/* LEFT — status card */}
          <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "14px", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontSize: "12px", color: "#22c55e", background: "rgba(34,197,94,0.08)", border: "0.5px solid rgba(34,197,94,0.2)", borderRadius: "100px", padding: "5px 12px", width: "fit-content" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", flexShrink: 0 }} />
              Available for new engagements
            </div>

            {[
              { label: "Email", value: "ariff@fullstacksap.com", href: "mailto:ariff@fullstacksap.com" },
              { label: "Location", value: "Kuala Lumpur, Malaysia" },
              { label: "Timezone", value: "MYT (UTC+8) · MY / SG / Remote SEA" },
            ].map(({ label, value, href }) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <p style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase" }}>{label}</p>
                {href
                  ? <a href={href} style={{ fontSize: "13px", color: "var(--text)", textDecoration: "none" }}>{value}</a>
                  : <p style={{ fontSize: "13px", color: "var(--text)" }}>{value}</p>
                }
              </div>
            ))}

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <p style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase" }}>Open to</p>
              <div className="hero-badges">
                <span className="hero-badge">Contract</span>
                <span className="hero-badge">Freelance</span>
                <span className="hero-badge">Full-time</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", paddingTop: "0.75rem", borderTop: "0.5px solid var(--border)" }}>
              {[
                { label: "LinkedIn ↗", href: "https://linkedin.com/in/rffgrayson" },
                { label: "GitHub ↗", href: "https://github.com/rffgrayson" },
                { label: "Substack ↗", href: "https://fullstacksap.substack.com" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  style={{ fontSize: "12px", color: "var(--accent)", textDecoration: "none" }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — form */}
          <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "you@company.com" },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor={id} style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase" }}>{label}</label>
                  <input id={id} type={type} placeholder={placeholder} style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", fontFamily: "Inter, sans-serif", color: "var(--text)", outline: "none", width: "100%" }} />
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="subject" style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase" }}>Subject</label>
              <input id="subject" type="text" placeholder="Project / role / engagement type" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", fontFamily: "Inter, sans-serif", color: "var(--text)", outline: "none", width: "100%" }} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="message" style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "1px", textTransform: "uppercase" }}>Message</label>
              <textarea id="message" rows={5} placeholder="Tell me about the engagement — scope, timeline, stack." style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", fontFamily: "Inter, sans-serif", color: "var(--text)", outline: "none", resize: "none", minHeight: "130px", width: "100%" }} />
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Send message ↗
            </button>
          </form>
        </div>

        <Link href="/" style={{ marginTop: "3rem", fontSize: "12px", color: "var(--text-dim)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
          ← Back to home
        </Link>
      </div>
    </div>
  );
}