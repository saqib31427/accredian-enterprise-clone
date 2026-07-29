const QUOTES = [
  {
    quote:
      "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%.",
    name: "L&D Director",
    org: "Global Fintech Firm",
  },
  {
    quote:
      "The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers now lead ML projects independently.",
    name: "VP of Engineering",
    org: "Enterprise SaaS Company",
  },
  {
    quote:
      "We onboarded 300 managers across three geographies at once. The dashboard made tracking progress genuinely simple for leadership.",
    name: "CHRO",
    org: "Manufacturing Conglomerate",
  },
];

export default function Testimonials() {
  return (
    <section id="stories" className="bg-paper py-20 sm:py-28">
      <div className="container-page">
        <p className="eyebrow">Success stories</p>
        <h2 className="section-heading mt-4 max-w-xl">
          What L&amp;D leaders say after the first cohort.
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {QUOTES.map((item) => (
            <figure
              key={item.name + item.org}
              className="flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-white p-8"
            >
              <blockquote className="font-display text-lg italic leading-snug text-ink">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-4 text-sm text-ink/55">
                <span className="block font-semibold text-ink">{item.name}</span>
                {item.org}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
