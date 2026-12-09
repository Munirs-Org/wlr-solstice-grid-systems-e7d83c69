import Link from "next/link";

export default function ServicesCtaBand() {
  return (
    <section
      id="book-assessment"
      aria-labelledby="book-assessment-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--accent)] py-12 text-[var(--accent-foreground)] md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-white/20 bg-white/5 px-6 py-10 md:px-12 md:py-14">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center">
            <div>
              <p className="font-work-sans text-xs font-medium uppercase tracking-wide text-white/80">
                Site Assessment
              </p>
              <h2
                id="book-assessment-heading"
                className="mt-2 text-balance font-outfit text-3xl font-semibold text-white md:text-4xl"
              >
                Start With a Site Assessment
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="font-work-sans text-base font-normal leading-relaxed text-white/90">
                Tell us about your property and what you want from solar,
                storage, or EV charging.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  data-open-quote
                  data-quote-mode="book"
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-white px-5 font-work-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
                >
                  Book a Site Assessment
                </button>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/40 px-5 font-work-sans text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
                >
                  Contact Solstice
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
