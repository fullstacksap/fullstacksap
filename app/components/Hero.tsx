import HeroModel from "./HeroModel";

const SIDE_NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Certifications", href: "#certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* 3D model background */}
      <HeroModel />

      <nav className="side-nav" aria-label="Page sections">
        {SIDE_NAV.map((l, i) => (
          <a key={l.label} href={l.href} className={i === 0 ? "active" : ""}>
            {l.label}
          </a>
        ))}
      </nav>

      <p className="eyebrow">SAP Consultant · Kuala Lumpur, Malaysia</p>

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
            Certified S/4HANA consultant based in KL, open to contract,
            freelance, and full-time engagements across Malaysia and Southeast
            Asia. Senior-quality delivery — minus the agency markup.
          </p>
        </div>

        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Discuss the project ↗</a>
          <a href="#services" className="btn-ghost">
            Scroll down <span className="scroll-dot">↓</span>
          </a>
        </div>

        <div className="about-card">
          <div className="about-card-top">
            <div className="avatar">
              <img
                src="/avatar.jpg"
                  alt="Muhammad Ariff"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }}
                />
            </div>
            <div>
              <p className="about-name">Muhammad Ariff</p>
              <p className="about-role">Independent SAP Consultant · Open to hire</p>
            </div>
          </div>
          <p className="about-body">
            SAP Consultant with S/4HANA implementation & AMS exposure on one of the most complex SAP landscapes in Asia.. Available for
            contract, freelance, and full-time roles in MY, SG &amp; remote
          </p>
          <div className="hero-badges">
            <span className="hero-badge">Contract</span>
            <span className="hero-badge">Freelance</span>
            <span className="hero-badge">Full-time</span>
          </div>
        </div>
      </div>
    </section>
  );
}