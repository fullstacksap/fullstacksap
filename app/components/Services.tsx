const SERVICES = [
  { num: "01", title: "S/4HANA Delivery", body: "Migration, greenfield/brownfield conversion, and full RICEFW delivery — BAdI, user-exits, data migration execution.", tags: ["LTMC", "RICEFW", "Brownfield", "RISE"] },
  { num: "02", title: "Finance & Controlling", body: "FI/CO process depth — GL, AP/AR, WHT, bank reconciliation, F110. I work at the intersection of config and ABAP.", tags: ["WHT", "F110", "BTE", "DMEE", "ACDOCA"] },
  { num: "03", title: "AMS & Support", body: "Post-go-live incident resolution, root cause analysis, and continuous improvement. Production-tested.", tags: ["Incident Mgmt", "Change Requests", "Root Cause"] },
  { num: "04", title: "Integration", body: "SAP Integration Suite iFlow design, debugging, and API connectivity. PI/PO migration experience.", tags: ["iFlow", "IDoc", "REST", "SOAP"] },
  { num: "05", title: "BTP & Fiori", body: "CAP, RAP, ABAP Cloud, Fiori Elements, OData V2/V4. Full-stack extensions on the modern SAP platform.", tags: ["CAP", "RAP", "ABAP Cloud", "OData V4"] },
];

const MODULES = ["FI", "CO", "MM", "SD", "PM", "Ariba"];

export default function Services() {
  return (
    <section className="fss-section" id="services">
      <div className="section-head reveal">
        <div>
          <p className="sec-label">02 — Specialization</p>
          <h2>What I work on</h2>
        </div>
        <a href="#contact" className="see-all">
          Get in touch ↗
        </a>
      </div>

      <div className="spec-grid reveal-stagger">
        {SERVICES.map((s) => (
          <div className="spec-card" key={s.num}>
            <p className="spec-num">{s.num}</p>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="spec-tags">
              {s.tags.map((t) => (
                <span className="spec-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="modules-strip reveal">
        <span className="modules-strip-label">FUNCTIONAL COVERAGE</span>
        <div className="modules-strip-items">
          {MODULES.map((m) => (
            <span className="modules-strip-item" key={m}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}