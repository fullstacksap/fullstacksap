import type { Metadata } from "next";
import "./globals.css";
import MeshCanvasWrapper from "./MeshCanvasWrapper";
import Interactions from "./Interactions";

export const metadata: Metadata = {
  title: "fullstacksap — SAP Consultant, KL",
  description:
    "Certified S/4HANA consultant specializing in private cloud, migration, implementation, and AMS. Senior-quality delivery without the agency markup.",
};

const SERVICES = [
  { num: "01", title: "Private Cloud & Migration", body: "S/4HANA cloud migration, technical assessments, brownfield and greenfield conversion support." },
  { num: "02", title: "Implementation", body: "End-to-end S/4HANA builds — ABAP custom development, BAPI enhancements, user-exit logic." },
  { num: "03", title: "AMS Support", body: "Post-go-live application management, incident resolution, and continuous improvement." },
  { num: "04", title: "CPI / Integration", body: "SAP Integration Suite iFlow design, debugging, monitoring, and API connectivity." },
  { num: "05", title: "Fiori & UI5", body: "Custom Fiori apps, Fiori Elements, and OData services. SAP UX your users will actually use." },
  { num: "06", title: "BTP Development", body: "CAP services, RAP objects, and full-stack BTP extensions on the modern SAP cloud platform." },
];

const CERTS = [
  { name: "BTP Solution Architect", code: "P_BTPA_2511", passed: true },
  { name: "ABAP Cloud Developer", code: "SAP Certification", passed: true },
  { name: "SAP CAP Developer", code: "Cloud Application Programming", passed: true },
  { name: "Fiori App Developer", code: "SAP UI5 / Fiori Elements", passed: true },
  { name: "SAP CPI / Integration Suite", code: "C_CPI_2601", passed: false },
];

const FAQS = [
  {
    q: "How is this different from hiring through a consultancy?",
    a: "With a firm, you're paying for overhead — management layers, account managers, brand premium. With me, you get a certified SAP consultant who actually does the work, at a day rate that reflects that. No markup for bodies you'll never see.",
  },
  {
    q: "Only 2 years of experience — is that enough?",
    a: "Those 2 years were on a live S/4HANA AMS engagement for Singapore Airlines — one of the most complex SAP landscapes in Asia. I've handled production incidents, ABAP development, CPI downtime, and Fiori delivery. Real-world depth beats cert-farming.",
  },
  {
    q: 'What does "without the enterprise bill" actually mean?',
    a: "Big 4 SAP rates for a consultant at my level run RM 800–1,500/day after firm markup. My rate is significantly lower — without compromising on delivery quality. Same output, faster turnaround, direct communication.",
  },
  {
    q: "Are you available for remote or overseas projects?",
    a: "Yes. Based in KL and comfortable with async/remote-first work. I've coordinated across MY/SG timezones throughout my current engagement. On-site travel can be arranged where needed.",
  },
];

const NAV_LINKS = [
  { label: "Expertise", href: "#expertise" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
];

const SIDE_NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="fss-root">
      <Interactions />

      {/* ── Animated mesh ── */}
      <div className="mesh-wrap">
        <MeshCanvasWrapper />
      </div>

      {/* ── Nav ── */}
      <nav className="fss-nav">
        <span className="fss-logo">
          fullstack<span className="accent">sap</span>
        </span>
        <div className="nav-pill">
          {NAV_LINKS.map((l, i) => (
            <a key={l.label} href={l.href} className={i === 0 ? "active" : ""}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-cta">Hire me ↗</a>
      </nav>

      {/* ── Hero ── */}
      <section className="hero" id="home">
        <nav className="side-nav">
          {SIDE_NAV.map((l, i) => (
            <a key={l.label} href={l.href} className={i === 0 ? "active" : ""}>
              {l.label}
            </a>
          ))}
        </nav>

        <p className="eyebrow">SAP Consultant · Kuala Lumpur</p>

        <h1>
          <span className="hero-word">Enterprise</span>{" "}
          <span className="hero-word">SAP.</span>
          <br />
          <span className="hero-word"><em>Without</em></span>{" "}
          <span className="hero-word"><em>the</em></span>
          <br />
          <span className="hero-word">enterprise</span>{" "}
          <span className="hero-word">bill.</span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-desc-block">
            <p className="sec-label">01 — What I do</p>
            <p className="hero-desc">
              Certified S/4HANA consultant specializing in private cloud,
              migration, implementation, and AMS. Senior-quality delivery —
              minus the agency markup.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">Discuss the project ↗</a>
            <a href="#expertise" className="btn-ghost">
              Scroll down <span className="scroll-dot">↓</span>
            </a>
          </div>

          <div className="about-card">
            <div className="about-card-top">
              <div className="avatar">MA</div>
              <div>
                <p className="about-name">Muhammad Ariff</p>
                <p className="about-role">Independent SAP Consultant</p>
              </div>
            </div>
            <p className="about-body">
              2+ years on live S/4HANA AMS for Singapore Airlines. 5 SAP
              certifications. I do the work — you talk to me directly.
            </p>
          </div>
        </div>
      </section>

      <hr className="fss-divider" />

      {/* ── Expertise ── */}
      <section className="fss-section" id="expertise">
        <div className="section-head reveal">
          <div>
            <p className="sec-label">02 — Specialization</p>
            <h2>What I work on</h2>
          </div>
          <a href="#contact" className="see-all">See all services ↗</a>
        </div>

        <div className="spec-grid reveal-stagger">
          {SERVICES.map((s) => (
            <div className="spec-card" key={s.num}>
              <p className="spec-num">{s.num}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="fss-divider" />

      {/* ── Certifications ── */}
      <section className="fss-section" id="certifications">
        <div className="section-head reveal">
          <div>
            <p className="sec-label">03 — Credentials</p>
            <h2>Certifications</h2>
          </div>
        </div>

        <div className="cert-list reveal-stagger">
          {CERTS.map((c) => (
            <div className="cert-item" key={c.name}>
              <div className="cert-left">
                <span className={`cert-dot ${c.passed ? "" : "wip"}`} />
                <div>
                  <p className="cert-name">{c.name}</p>
                  <p className="cert-code">{c.code}</p>
                </div>
              </div>
              <span className={`cert-tag ${c.passed ? "passed" : "wip"}`}>
                {c.passed ? "Passed" : "In Progress"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <hr className="fss-divider" />

      {/* ── FAQ ── */}
      <section className="fss-section" id="contact">
        <div className="section-head reveal">
          <div>
            <p className="sec-label">04 — FAQ</p>
            <h2>Why hire me?</h2>
          </div>
        </div>

        <div className="faq-list reveal-stagger">
          {FAQS.map((f, i) => (
            <details className="faq-item" key={i}>
              <summary className="faq-summary">
                {f.q}
                <span className="faq-icon" aria-hidden="true">+</span>
              </summary>
              <p className="faq-body">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="fss-footer reveal">
        <p className="footer-copy">© 2025 fullstacksap.com · Muhammad Ariff Azman</p>
        <div className="footer-links">
          {["Blog", "Projects", "LinkedIn", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}