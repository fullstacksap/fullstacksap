"use client";

// ── Add your own certs here ──────────────────────────────────────────────────
// Each entry shows as a card in the scrolling marquee.
// passed: true = green dot, false = amber "In Progress"
const CERTS: { name: string; code: string; passed: boolean }[] = [
  // Example stubs — replace with your real certs
  { name: "BTP Solution Architect", code: "P_BTPA_2511", passed: true },
  { name: "ABAP Cloud Developer", code: "SAP Cert", passed: true },
  { name: "SAP CAP Developer", code: "C_CPE_2601", passed: true },
  { name: "Fiori App Developer", code: "SAP Cert", passed: true },
  { name: "CPI / Integration Suite", code: "C_CPI_2601", passed: false },
];
// ────────────────────────────────────────────────────────────────────────────

export default function Certifications() {
  // Duplicate for seamless loop
  const doubled = [...CERTS, ...CERTS];

  return (
    <section className="fss-section certs-section" id="certifications">
      <div className="section-head reveal">
        <div>
          <p className="sec-label">04 — Credentials</p>
          <h2>Certifications</h2>
        </div>
        <p className="certs-hint">Add yours above in <code>Certifications.tsx</code></p>
      </div>

      <div className="marquee-wrap reveal">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-card-inner">
                <span className={`cert-dot-lg ${c.passed ? "" : "wip"}`} />
                <div>
                  <p className="cert-card-name">{c.name}</p>
                  <p className="cert-card-code">{c.code}</p>
                </div>
              </div>
              <span className={`cert-tag ${c.passed ? "passed" : "wip"}`}>
                {c.passed ? "Passed" : "In Progress"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
