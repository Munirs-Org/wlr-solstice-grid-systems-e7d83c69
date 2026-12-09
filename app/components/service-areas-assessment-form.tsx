"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const inputClasses =
  "h-11 w-full rounded-[10px] border border-[#dcd6ca] bg-white px-3 text-base text-[#1a1917] tabular-nums placeholder:text-[#8a8577] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]";

const labelClasses =
  "mb-1.5 block text-xs font-medium uppercase tracking-widest text-[#1a1917]";

type Status = "idle" | "sending" | "error";

export default function ServiceAreasAssessmentForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [prefill, setPrefill] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "Austin, TX",
    propertyType: "Residential",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service =
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("subject");
    if (service) {
      setPrefill(service);
      setForm((f) => ({
        ...f,
        message: `I am interested in ${service} for my property.`,
      }));
    }
  }, []);

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      setStatus("idle");
      setForm({
        name: "",
        email: "",
        address: "",
        city: "Austin, TX",
        propertyType: "Residential",
        message: prefill
          ? `I am interested in ${prefill} for my property.`
          : "",
      });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="property-assessment"
      aria-labelledby="assessment-heading"
      className="w-full bg-[#e8e3d9] py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-10 md:grid-cols-[2fr_3fr]">
          <div>
            <p className="font-medium text-xs uppercase tracking-widest text-[#b45309]">
              Property Assessment
            </p>
            <h2
              id="assessment-heading"
              className="mt-3 font-semibold text-3xl leading-tight text-[#1a1917] md:text-4xl"
            >
              Request a Property Assessment
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a463d]">
              Tell us where your property is and what you want your energy
              system to do.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4a463d]">
              We design architectural solar arrays, whole-home battery storage,
              and commercial microgrids across Austin, TX, West Lake Hills,
              Round Rock, and Cedar Park. Every assessment starts with your
              roof, your usage, and your goals, not a fixed package.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4a463d]">
              Prefer to talk it through first?{" "}
              <Link
                href="/contact"
                className="font-medium text-[#b45309] underline underline-offset-4 hover:text-[#92400e]"
              >
                Contact Solstice Grid Systems
              </Link>{" "}
              and we will follow up with next steps.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            aria-busy={status === "sending"}
            noValidate
            className="min-w-0 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="assessment-name" className={labelClasses}>
                  Full name
                </label>
                <input
                  id="assessment-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="assessment-email" className={labelClasses}>
                  Email
                </label>
                <input
                  id="assessment-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="assessment-address" className={labelClasses}>
                  Property address
                </label>
                <input
                  id="assessment-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  inputMode="numeric"
                  required
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="Street address and ZIP"
                  className={`${inputClasses} tabular-nums`}
                />
              </div>
              <div>
                <label htmlFor="assessment-city" className={labelClasses}>
                  Service area
                </label>
                <select
                  id="assessment-city"
                  name="city"
                  required
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={`${inputClasses} appearance-none`}
                >
                  <option value="Austin, TX">Austin, TX</option>
                  <option value="West Lake Hills">West Lake Hills</option>
                  <option value="Round Rock">Round Rock</option>
                  <option value="Cedar Park">Cedar Park</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="assessment-type" className={labelClasses}>
                  Property type
                </label>
                <select
                  id="assessment-type"
                  name="propertyType"
                  required
                  value={form.propertyType}
                  onChange={(e) => update("propertyType", e.target.value)}
                  className={`${inputClasses} appearance-none`}
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <div>
                <label htmlFor="assessment-interest" className={labelClasses}>
                  Interested in
                </label>
                <input
                  id="assessment-interest"
                  name="interest"
                  type="text"
                  value={prefill}
                  onChange={(e) => setPrefill(e.target.value)}
                  placeholder="e.g. Architectural Solar Arrays"
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label htmlFor="assessment-message" className={labelClasses}>
                Project details
              </label>
              <textarea
                id="assessment-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Roof type, energy goals, timeline, or anything else we should know."
                className={`${inputClasses} h-auto resize-y py-2.5`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-11 min-h-11 items-center justify-center rounded-[8px] bg-[#b45309] px-6 font-medium whitespace-nowrap shrink-0 text-[var(--primary-foreground)] transition-colors hover:bg-[#92400e] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
              >
                {status === "sending" ? "Sending Request" : "Request Assessment"}
              </button>
              <p
                aria-live="polite"
                className="text-sm text-[#4a463d]"
                role={status === "error" ? "alert" : undefined}
              >
                {status === "sending"
                  ? "We are preparing your assessment request."
                  : status === "error"
                    ? "Something went wrong. Please review your entries and try again."
                    : "We confirm requests within two business days."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
