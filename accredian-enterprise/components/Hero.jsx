export default function Hero() {
  return (
    <section id="platform" className="relative overflow-hidden bg-ink text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(200,155,60,0.18), transparent 45%), radial-gradient(circle at 85% 0%, rgba(200,155,60,0.12), transparent 40%)",
        }}
      />
      <div className="container-page relative grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="eyebrow text-gold-light">India&apos;s Enterprise Learning Partner</p>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Upskill your workforce,{" "}
            <span className="italic text-gold-light">at the pace of your ambition.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            We partner with IITs, IIMs, and global universities to design cohort learning
            journeys, pair every team with live mentors, and report the ROI in numbers your
            board will believe.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Book a consultation
            </a>
            <a href="#process" className="btn-secondary">
              See how it works
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-white/50">
            <p className="font-mono text-xs uppercase tracking-widest">Trusted by L&amp;D teams at</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-lg text-white/70">
              <span>Baytek</span>
              <span>Novanta</span>
              <span>Fincrest</span>
              <span>Orbital Labs</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-card backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                  Cohort Command Center
                </p>
                <p className="font-display text-lg">Q3 Data &amp; AI Track</p>
              </div>
              <span className="rounded-full bg-gold/15 px-3 py-1 font-mono text-[11px] text-gold-light">
                Live
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <StatBlock label="Learners active" value="1,284" />
              <StatBlock label="Completion rate" value="94%" />
              <StatBlock label="Mentor sessions" value="312" />
              <StatBlock label="Velocity lift" value="+40%" />
            </div>

            <div className="mt-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-white/50">
                Module progress
              </p>
              <div className="space-y-2.5">
                <ProgressRow label="Applied Statistics" value={92} />
                <ProgressRow label="ML in Production" value={78} />
                <ProgressRow label="Leading AI Teams" value={61} />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-xl bg-gold px-5 py-4 text-ink shadow-card sm:block">
            <p className="font-display text-2xl leading-none">500+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink/70">
              Enterprises onboarded
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBlock({ label, value }) {
  return (
    <div className="rounded-xl bg-white/[0.03] px-4 py-3">
      <p className="font-display text-2xl">{value}</p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/45">{label}</p>
    </div>
  );
}

function ProgressRow({ label, value }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-white/60">
        <span>{label}</span>
        <span className="font-mono">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
