const FAQS = [
  {
    q: "How is this different from hiring through a consultancy?",
    a: "With a firm, you're paying for overhead — management layers, account managers, brand premium. With me, you get a certified SAP consultant who actually does the work, at a day rate that reflects that. No markup for bodies you'll never see.",
  },
  {
    q: "Are you open to full-time roles, not just freelance?",
    a: "Yes — I'm open to contract, freelance, contract-to-hire, and full-time positions. If you need someone embedded in your team long-term, that works too. Let's talk about what fits your engagement model.",
  },
  {
    q: "Only 2 years of experience — is that enough?",
    a: "Those 2 years were on a live S/4HANA AMS engagement for Singapore Airlines — one of the most complex SAP landscapes in Asia. Production incidents, ABAP development, CPI downtime, Fiori delivery. Real-world depth beats cert-farming.",
  },
  {
    q: 'What does "without the enterprise bill" mean?',
    a: "Big 4 SAP rates run RM 800–1,500/day after firm markup. My rate is significantly lower — without compromising on delivery quality. Same output, faster turnaround, direct communication with the person doing the work.",
  },
  {
    q: "Are you available for remote or overseas engagements?",
    a: "Yes. Based in KL and comfortable with async/remote-first work. Available across Malaysia, Singapore, and remote SEA. I've coordinated across MY/SG timezones throughout my current engagement. On-site travel can be arranged.",
  },
];

export default function Faq() {
  return (
    <section className="fss-section" id="contact">
      <div className="section-head reveal">
        <div>
          <p className="sec-label">05 — FAQ</p>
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
  );
}
