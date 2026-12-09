import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeAssessmentCta() {
  return (
    <section
      aria-labelledby="home-assessment-heading"
      className="wlr-bg-editorial-rules bg-[var(--primary)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] border border-white/20 px-6 py-10 md:grid-cols-[2fr_3fr] md:px-12 md:py-14">
          <div className="min-w-0">
            <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-white/70">
              Site Assessment
            </p>
            <h2
              id="home-assessment-heading"
              className="mt-2 font-outfit text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Start With Your Property
            </h2>
          </div>
          <div className="flex min-w-0 flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-work-sans text-base font-normal leading-relaxed text-white/85">
              Tell us about your property and what you want your energy system
              to support.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                data-quote-mode="book"
                className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-white px-5 font-work-sans text-sm font-medium text-[var(--primary)] transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] px-5 font-work-sans text-sm font-medium text-white transition-colors hover:text-white/80 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
