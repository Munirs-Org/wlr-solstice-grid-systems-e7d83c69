import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServicesConversionBand() {
  return (
    <section
      aria-labelledby="services-plan-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <div>
            <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[var(--accent-foreground)]/80">
              Site Assessment
            </p>
            <h2
              id="services-plan-heading"
              className="mt-2 max-w-[20ch] text-balance font-outfit text-3xl font-semibold leading-tight md:text-4xl"
            >
              Plan Solar for Your Property
            </h2>
          </div>
          <div>
            <p className="font-work-sans text-base font-normal leading-relaxed text-[var(--accent-foreground)]/90">
              Tell us about your roof and whether you&rsquo;re considering
              battery storage or EV charging.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote
                data-quote-mode="book"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--accent-foreground)] px-5 font-medium text-[var(--accent)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Book a Site Assessment
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </button>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--accent-foreground)]/40 px-5 font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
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
