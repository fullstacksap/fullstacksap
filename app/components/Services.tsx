const SERVICES = [
  {
    num: "01",
    title: "Private Cloud & Migration",
    body: "S/4HANA migration, brownfield/greenfield conversion, and legacy data migration execution. Primarily private cloud — open to public cloud and RISE with SAP engagements.",
    tags: ["LTMC", "LSMW", "BAPI", "Brownfield", "Greenfield", "RISE with SAP"],
  },
  {
    num: "02",
    title: "Implementation & RICEFW",
    body: "End-to-end S/4HANA builds — full RICEFW delivery, BAdI/user-exit implementations, and custom enhancements.",
    tags: ["Reports", "Interfaces", "Conversions", "Enhancements", "Forms", "Workflows"],
  },
  {
    num: "03",
    title: "AMS Support",
    body: "Post-go-live application management, incident resolution, root cause analysis, and continuous improvement.",
    tags: ["Incident Mgmt", "Change Requests", "Root Cause Analysis"],
  },
  {
    num: "04",
    title: "CPI / Integration",
    body: "SAP Integration Suite iFlow design, debugging, monitoring, and API connectivity.",
    tags: ["iFlow", "API Management", "IDoc", "REST", "SOAP"],
  },
  {
    num: "05",
    title: "Fiori & UI5",
    body: "Custom Fiori apps, Fiori Elements, and OData services. SAP UX your users actually like.",
    tags: ["Fiori Elements", "UI5", "OData", "RAP"],
  },
  {
    num: "06",
    title: "BTP Development",
    body: "CAP services, RAP objects, and full-stack BTP extensions on the modern SAP cloud platform.",
    tags: ["CAP", "RAP", "ABAP Cloud", "BTP"],
  },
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
        <span className="modules-strip-label">Modules covered</span>
        <div className="modules-strip-items">
          {MODULES.map((m) => (
            <span className="modules-strip-item" key={m}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}