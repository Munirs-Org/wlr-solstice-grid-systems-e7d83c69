import Link from "next/link";

export default function AboutCtaBand() {
  return (
    <section
      id="site-assessment"
      aria-labelledby="about-cta-heading"
      className="wlr-bg-grid bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="about-cta-heading"
            className="font-outfit text-3xl font-semibold text-balance text-[var(--primary-foreground)] md:text-4xl"
          >
            What Fits Your Property?
          </h2>
          <p className="max-w-xl font-work-sans text-base leading-relaxed text-[var(--primary-foreground)]/90">
            Tell us about your property and what you want your energy system to
            support.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-quote-mode="book"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-white px-5 font-work-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/60 px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
