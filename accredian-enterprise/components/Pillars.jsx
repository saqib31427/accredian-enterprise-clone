const PILLARS = [
  {
    title: "Co-created curriculum",
    body: "Every program is built with faculty from IITs, IIMs, and global universities, then stress-tested against your team's real workflows.",
  },
  {
    title: "Live mentorship",
    body: "500+ practitioners run weekly 1:1 and cohort sessions, so learning doesn't stall the moment the video ends.",
  },
  {
    title: "Structured cohorts",
    body: "Peer accountability and shared deadlines push completion rates above 94%, well past the industry's self-paced average.",
  },
  {
    title: "Real-time analytics",
    body: "A single dashboard tracks engagement, skill growth, and ROI, so reporting to leadership takes minutes, not weeks.",
  },
];

export default function Pillars() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">The Platform</p>
          <h2 className="section-heading mt-4">
            Everything an L&amp;D team needs, none of the busywork.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-ink/10 bg-white p-8 transition-shadow hover:shadow-card"
            >
              <h3 className="font-display text-xl text-ink">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
