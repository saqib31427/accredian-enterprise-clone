const STEPS = [
  {
    n: "01",
    title: "Diagnose",
    body: "Our consultants map skill gaps against your business goals and team structure.",
  },
  {
    n: "02",
    title: "Design",
    body: "We co-create a custom learning journey with our academic partners.",
  },
  {
    n: "03",
    title: "Deploy",
    body: "Teams are onboarded with platform access, orientation, and mentor assignment.",
  },
  {
    n: "04",
    title: "Mentor",
    body: "Weekly live sessions keep momentum with practitioners, not just playback speed.",
  },
  {
    n: "05",
    title: "Measure",
    body: "Real-time analytics and monthly reviews keep ROI visible to every stakeholder.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-ink py-20 text-white sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-light">How it works</p>
          <h2 className="section-heading mt-4 text-white">
            A five-step pipeline from skill gap to measurable outcome.
          </h2>
        </div>

        <ol className="mt-16 grid gap-0 md:grid-cols-5">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              className="relative border-t border-white/15 py-6 pr-6 md:border-t-0 md:border-l md:py-2 md:pl-6"
            >
              <span className="font-mono text-sm text-gold-light">{step.n}</span>
              <h3 className="mt-3 font-display text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
