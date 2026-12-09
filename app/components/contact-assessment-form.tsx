"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const LOCATIONS = [
  "Austin, TX",
  "West Lake Hills",
  "Round Rock",
  "Cedar Park",
  "Other or unsure",
];

const PROJECT_TYPES = [
  "Architectural Solar Arrays",
  "Whole Home Battery Storage",
  "EV Charger Integration",
  "Commercial Microgrids",
  "Not sure",
];

const inputClasses =
  "h-10 w-full rounded-[10px] border border-[#dcd6ca] bg-white px-3 text-sm text-[#1a1917] placeholder:text-[#8a8578] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:border-[#b45309]";

const labelClasses = "block text-xs font-medium text-[#1a1917] mb-1.5";

export default function ContactAssessmentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState("");
  const [goals, setGoals] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model") || params.get("subject");
    if (item) {
      const match = PROJECT_TYPES.find(
        (t) => t.toLowerCase() === item.toLowerCase()
      );
      if (match) setProjectType(match);
      else setGoals((g) => g || `Interested in: ${item}`);
    }
  }, []);

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Please enter a valid email address.";
    if (!location) next.location = "Please select a property location.";
    if (!projectType) next.projectType = "Please select a project type.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("error");
      const firstInvalid = ["name", "email", "location", "projectType"].find(
        (k) => next[k]
      );
      if (firstInvalid === "name") nameRef.current?.focus();
      return;
    }
    setStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1 text-xs text-[#b45309]">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section
      id="assessment-request"
      aria-labelledby="assessment-request-heading"
      className="w-full bg-[#e8e3d9] py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-8 items-start">
          {/* Form card, wider left column */}
          <div className="rounded-[14px] border border-[#dcd6ca] bg-[#faf8f4] p-6 md:p-8">
            <h2
              id="assessment-request-heading"
              className="font-outfit font-semibold text-3xl md:text-4xl text-[#1a1917]"
            >
              Tell Us About Your Property
            </h2>
            <p className="mt-3 font-work-sans text-base leading-relaxed text-[#4a463d]">
              Tell us where the project is and what you have in mind. Sending a
              request does not confirm an appointment.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-busy={status === "sending"}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="caf-name" className={labelClasses}>
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="caf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClasses}
                    placeholder="Your name"
                  />
                  {fieldError("name")}
                </div>
                <div>
                  <label htmlFor="caf-email" className={labelClasses}>
                    Email
                  </label>
                  <input
                    id="caf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClasses}
                    placeholder="you@example.com"
                  />
                  {fieldError("email")}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="caf-location" className={labelClasses}>
                    Property location
                  </label>
                  <select
                    id="caf-location"
                    name="location"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "location-error" : undefined
                    }
                    className={inputClasses}
                  >
                    <option value="" disabled>
                      Select a location
                    </option>
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {fieldError("location")}
                </div>
                <div>
                  <label htmlFor="caf-project-type" className={labelClasses}>
                    Project type
                  </label>
                  <select
                    id="caf-project-type"
                    name="projectType"
                    required
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={
                      errors.projectType ? "projectType-error" : undefined
                    }
                    className={inputClasses}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {fieldError("projectType")}
                </div>
              </div>

              <div>
                <label htmlFor="caf-goals" className={labelClasses}>
                  Project goals <span className="font-normal text-[#8a8578]">(optional)</span>
                </label>
                <textarea
                  id="caf-goals"
                  name="goals"
                  rows={4}
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="w-full rounded-[10px] border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] placeholder:text-[#8a8578] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:border-[#b45309]"
                  placeholder="Roof orientation, backup priorities, EV charging plans, or anything else worth knowing."
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[#b45309] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#9a4708] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                {status === "sending" ? "Sending request…" : "Send Assessment Request"}
              </button>

              <p aria-live="polite" className="text-sm">
                {status === "sent" && (
                  <span className="text-[#1a1917]">Request received. We will review your property details and follow up.</span>
                )}
              </p>
              {status === "error" && Object.keys(errors).length > 0 && (
                <p role="alert" className="text-sm text-[#b45309]">
                  Please correct the highlighted fields and try again.
                </p>
              )}
            </form>
          </div>

          {/* Preparation note, right column */}
          <aside className="rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8] p-6 md:p-8">
            <h3 className="font-outfit font-semibold text-xl text-[#1a1917]">
              Helpful to Include
            </h3>
            <p className="mt-3 font-work-sans text-base leading-relaxed text-[#4a463d]">
              If you have them, share roof plans, backup priorities, or EV
              charging needs. Anything you include helps us prepare a more
              accurate assessment before we visit the property.
            </p>
            <p className="mt-4 font-work-sans text-base leading-relaxed text-[#4a463d]">
              Not sure where to start? Browse the regions we design for on the{" "}
              <Link
                href="/service-areas"
                className="font-medium text-[#b45309] underline underline-offset-4 hover:text-[#9a4708]"
              >
                service areas
              </Link>{" "}
              page.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
