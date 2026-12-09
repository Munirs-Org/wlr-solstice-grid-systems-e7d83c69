import Link from "next/link";

export default function ServiceAreasCta() {
  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="wlr-bg-editorial-rules bg-[var(--primary)] py-12 text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <p className="font-work-sans text-xs font-medium uppercase tracking-widest opacity-80">
              Get Started
            </p>
            <h2
              id="service-areas-cta-heading"
              className="font-outfit mt-2 text-balance text-3xl font-semibold leading-tight md:text-4xl"
            >
              Planning Solar for Your Property?
            </h2>
          </div>
          <div className="flex flex-col items-start justify-center gap-6">
            <p className="font-work-sans max-w-prose text-base leading-relaxed opacity-90">
              Start with a site assessment to discuss solar, storage, or EV
              charging.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="true"
                data-open-quote-mode="book"
                className="font-work-sans inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-background px-5 font-medium text-[var(--primary)] transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="font-work-sans inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--primary-foreground)] px-5 font-medium transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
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
