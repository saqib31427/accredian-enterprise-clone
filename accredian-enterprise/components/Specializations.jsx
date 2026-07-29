"use client";

import { useEffect, useState } from "react";

export default function Specializations() {
  const [programs, setPrograms] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/programs")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setPrograms(data.programs || []);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="programs" className="bg-mist py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Specializations</p>
            <h2 className="section-heading mt-4">Domain depth, not generic modules.</h2>
          </div>
          <p className="max-w-sm text-sm text-ink/55">
            Programs are pulled live from our catalog API and refreshed as new cohorts and
            partner institutions come online.
          </p>
        </div>

        {status === "loading" && (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/70" />
            ))}
          </div>
        )}

        {status === "error" && (
          <p className="mt-14 text-sm text-ink/60">
            We couldn&apos;t load the program catalog right now. Please refresh the page.
          </p>
        )}

        {status === "ready" && (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <div
                key={program.id}
                className="rounded-2xl border border-ink/10 bg-white p-7 transition-transform hover:-translate-y-1"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-gold-dark">
                  {program.partner}
                </p>
                <h3 className="mt-3 font-display text-lg text-ink">{program.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{program.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
