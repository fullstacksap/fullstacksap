"use client";

const CERTS: { name: string; code: string; passed: boolean; badge: string }[] = [
  { name: "BTP Solution Architect", code: "P_BTPA_2511",  passed: true,  badge: "/certs/btp.png"   },
  { name: "ABAP Cloud Developer",   code: "SAP Cert",     passed: true,  badge: "/certs/abap.png"  },
  { name: "SAP Build",              code: "SAP Cert",     passed: true,  badge: "/certs/build.png" },
  { name: "SAP CAP Developer",      code: "C_CPE_2601",   passed: true,  badge: "/certs/cap.png"   },
];

export default function Certifications() {
  const doubled = [...CERTS, ...CERTS];

  return (
    <section className="fss-section certs-section" id="certifications">
      <div className="section-head reveal">
        <div>
          <p className="sec-label">04 — Credentials</p>
          <h2>Certifications</h2>
        </div>
      </div>

      <div className="marquee-wrap reveal">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-badge-wrap">
                <img
                  src={c.badge}
                  alt={c.name}
                  className="cert-badge-img"
                  draggable={false}
                />
              </div>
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