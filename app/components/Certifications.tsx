"use client";

const CERTS: { name: string; badge: string }[] = [
  { name: "FI Consultant",      badge: "/certs/fi.png"   },
  { name: "BTP Solution Architect", badge: "/certs/btp.png"   },
  { name: "ABAP Cloud Developer",   badge: "/certs/abap.png"  },
  { name: "SAP Integration Developer",              badge: "/certs/cpi.png" },
  { name: "SAP CAP Developer",      badge: "/certs/cap.png"   },
];

export default function Certifications() {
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
          {CERTS.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-badge-wrap">
                <img src={c.badge} alt={c.name} className="cert-badge-img" draggable={false}/>
              </div>
            </div>
          ))}
        </div>
        <div className="marquee-track" aria-hidden="true">
          {CERTS.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-badge-wrap">
                <img src={c.badge} alt={c.name} className="cert-badge-img" draggable={false}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}