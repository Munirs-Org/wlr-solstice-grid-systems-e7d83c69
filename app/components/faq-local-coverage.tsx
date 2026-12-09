import Link from "next/link";

export default function FaqLocalCoverage() {
  return (
    <section
      id="local-coverage"
      aria-labelledby="local-coverage-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="local-coverage-heading"
            className="font-outfit text-3xl font-semibold text-[var(--color-foreground)]"
          >
            Where We Design Solar Systems
          </h2>
          <p className="font-work-sans text-base font-normal text-[var(--color-foreground)]/80">
            We serve Austin, TX, West Lake Hills, Round Rock, and Cedar Park.
          </p>
          <Link
            href="/service-areas"
            className="inline-flex min-h-11 items-center font-work-sans text-sm font-medium text-[var(--color-primary)] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
