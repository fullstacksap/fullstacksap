import HeroModel from "./HeroModel";

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* 3D model background */}
      <HeroModel />

      <p className="eyebrow">Field notes on modern SAP development</p>

      <h1>
        <span className="hero-word">Enterprise</span>{" "}
        <span className="hero-word">SAP.</span>
        <br />
        <span className="hero-word"><em>Written</em></span>{" "}
        <span className="hero-word"><em>from</em></span>
        <br />
        <span className="hero-word">real</span>{" "}
        <span className="hero-word">work.</span>
      </h1>

      <div className="hero-bottom">
        <div className="hero-desc-block">
          <p className="sec-label">01 — What this is</p>
          <p className="hero-desc">
            Real problems from real SAP implementation work — CPI bugs, RAP
            vs CAP decisions, ABAP habits that break in the cloud era — plus
            a growing set of tutorials for developers navigating S/4HANA,
            BTP, and the cloud-era SAP stack.
          </p>
        </div>

        <div className="hero-actions">
          <a href="/blog" className="btn-primary">Read the blog ↗</a>
          <a href="/tutorials" className="btn-ghost">
            Browse tutorials <span className="scroll-dot">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}