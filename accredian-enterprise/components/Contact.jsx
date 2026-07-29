import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink py-20 text-white sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow text-gold-light">Get started</p>
          <h2 className="section-heading mt-4 text-white">
            Tell us where your team is stuck. We&apos;ll map the path forward.
          </h2>
          <p className="mt-5 max-w-md text-white/65">
            One call with our enterprise consultants is usually enough to scope a pilot
            cohort. No obligation, no generic sales deck.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 text-ink shadow-card sm:p-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
