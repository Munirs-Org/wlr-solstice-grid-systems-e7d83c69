import Link from "next/link";

export default function WlrTemplatesServiceAreasCtaBand() {
  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="wlr-bg-editorial-rules bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_3fr] md:items-center">
          <div className="min-w-0">
            <h2
              id="service-areas-cta-heading"
              className="font-outfit text-3xl font-semibold leading-tight"
            >
              Start With a Site Assessment
            </h2>
          </div>
          <div className="flex min-w-0 flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-work-sans text-base font-normal leading-relaxed">
              Tell us about your property and what you want your energy system
              to do.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary-foreground)] px-5 font-work-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--primary-foreground)]/40 px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
