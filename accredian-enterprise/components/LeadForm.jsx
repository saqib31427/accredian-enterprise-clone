"use client";

import { useState } from "react";

const INITIAL_STATE = {
  name: "",
  email: "",
  company: "",
  teamSize: "1-50",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gold/30 bg-gold/10 p-8 text-center">
        <p className="font-display text-xl text-ink">Thanks — we&apos;ll be in touch.</p>
        <p className="mt-2 text-sm text-ink/60">
          A member of our enterprise team will reach out within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline-ink mt-6"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" name="name" value={form.name} onChange={handleChange} required />
      <Field
        label="Work email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <Field
        label="Company"
        name="company"
        value={form.company}
        onChange={handleChange}
        required
      />
      <div>
        <label htmlFor="teamSize" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink/60">
          Team size
        </label>
        <select
          id="teamSize"
          name="teamSize"
          value={form.teamSize}
          onChange={handleChange}
          className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
        >
          <option value="1-50">1–50</option>
          <option value="51-200">51–200</option>
          <option value="201-1000">201–1,000</option>
          <option value="1000+">1,000+</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink/60">
          What are you hoping to solve for?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
          placeholder="e.g. We need to upskill 60 engineers on applied ML in Q4."
        />
      </div>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-red-600">{errorMsg}</p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
          {status === "submitting" ? "Sending..." : "Request a consultation"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", value, onChange, required }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
      />
    </div>
  );
}
