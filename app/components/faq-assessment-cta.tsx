"use client";

import Link from "next/link";

export default function FaqAssessmentCta() {
  return (
    <section id="site-assessment" aria-labelledby="faq-assessment-heading" className="bg-[var(--surface)] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
            <h2
              id="faq-assessment-heading"
              className="font-outfit text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
            >
              Start With Your Property
            </h2>
            <div className="flex flex-col gap-6">
              <p className="font-work-sans text-base font-normal text-[var(--foreground)]">
                Tell us about your roof, backup priorities, or charging needs so we can discuss what fits your property.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-open-quote
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
                    );
                  }}
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                >
                  Book a Site Assessment
                </button>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--border)] bg-transparent px-5 font-work-sans text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
