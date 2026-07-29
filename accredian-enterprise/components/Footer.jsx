const COLUMNS = [
  {
    title: "Platform",
    links: ["How it works", "Analytics dashboard", "Mentorship network", "Case studies"],
  },
  {
    title: "Programs",
    links: ["AI & Generative AI", "Data Science", "Product Management", "CXO Leadership"],
  },
  {
    title: "Company",
    links: ["About Accredian", "Careers", "Partner institutions", "Blog"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 text-white/70">
      <div className="container-page">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">
                A
              </span>
              Accredian Enterprise
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              India&apos;s enterprise learning partner, co-designing cohorts with IITs, IIMs,
              and global universities.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-xs uppercase tracking-widest text-white/40">{col.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 py-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Accredian Enterprise. Educational clone project — not affiliated with Accredian.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
