const STATS = [
  { value: "500+", label: "Enterprises partnered" },
  { value: "94%", label: "Average completion rate" },
  { value: "500+", label: "Practitioner mentors" },
  { value: "40%", label: "Avg. team velocity lift" },
];

export default function Stats() {
  return (
    <section className="border-y border-ink/10 bg-white py-14">
      <div className="container-page grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="font-display text-4xl text-ink sm:text-5xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink/50 sm:text-sm sm:normal-case sm:tracking-normal">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
