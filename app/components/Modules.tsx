const MODULES = [
  { code: "FI", name: "Financial Accounting" },
  { code: "CO", name: "Controlling" },
  { code: "MM", name: "Materials Management" },
  { code: "SD", name: "Sales & Distribution" },
  { code: "PM", name: "Plant Maintenance" },
  { code: "Ariba", name: "SAP Ariba Procurement" },
];

export default function Modules() {
  return (
    <section className="fss-section" id="modules">
      <div className="section-head reveal">
        <div>
          <p className="sec-label">03 — Coverage</p>
          <h2>Functional modules</h2>
        </div>
      </div>

      <div className="modules-grid reveal-stagger">
        {MODULES.map((m) => (
          <div className="module-card" key={m.code}>
            <span className="module-code">{m.code}</span>
            <span className="module-name">{m.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}