import Link from "next/link";

export default function BlogAssessmentCta() {
  return (
    <section
      aria-labelledby="blog-assessment-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2
              id="blog-assessment-heading"
              className="font-outfit text-balance text-3xl font-semibold leading-tight md:text-4xl"
            >
              What fits your property?
            </h2>
            <p className="font-work-sans mt-4 max-w-prose text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Discuss solar, storage, or EV charging for your home or business
              in the Austin area.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote
                aria-haspopup="dialog"
                className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-white px-6 font-work-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/60 px-6 font-work-sans text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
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
