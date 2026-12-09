import Link from "next/link";

export default function WlrTemplatesLocalServicesAssessmentCta() {
  return (
    <section
      aria-labelledby="local-assessment-heading"
      className="wlr-bg-editorial-rules bg-primary py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="local-assessment-heading"
            className="font-outfit text-3xl font-semibold tracking-tight text-balance text-white"
          >
            Plan Solar for Your Property
          </h2>
          <p className="font-work-sans max-w-[52ch] text-base font-normal leading-relaxed text-white/90">
            Tell us about your property and what you want your energy system to do.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-open-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/30 bg-white px-5 font-medium text-[var(--primary)] transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/40 px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
