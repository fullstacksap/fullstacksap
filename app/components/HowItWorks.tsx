const mono = "font-mono uppercase tracking-[0.14em]";

export default function HowItWorks() {
  return (
    <section
      id="how-this-works"
      aria-labelledby="how-this-works-title"
      className="relative z-5 border-t border-border px-5 py-16 md:px-10"
    >
      <div className="mx-auto grid w-full max-w-350 gap-8 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-10">
        <h2
          id="how-this-works-title"
          className={`text-[11px] font-normal text-brand ${mono}`}
        >
          How this works
        </h2>

        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <p className="text-[17px] leading-relaxed first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:text-[56px] first-letter:leading-[0.8] first-letter:font-extrabold first-letter:text-brand">
            SAP knowledge usually arrives in scattered pieces: a tcode list
            here, a post about one error there, a course that ends at the exam.
            You can end up able to build a RAP service and still not know why
            an IDoc never reached the partner.
          </p>

          <div className="space-y-5 border-border text-[17px] leading-relaxed md:border-l md:pl-10">
            <p>
              Every note and guide here follows one shape: the problem, the
              setup, the steps, what broke, and what it cost. It comes from
              implementation and support work across ABAP, CAP, CPI, PI/PO,
              BTP and Fiori, with no client names and no internal code.
            </p>
            <p>
              Each post says how far to trust it: notes, tested in my sandbox,
              or used on a project. I hold five SAP certifications: BTP
              Solution Architect, CAP, ABAP Cloud, CPI and BTP Admin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
