import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      id="local-service-hero"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--color-background)]"
    >
      {/* Single full-width atmospheric layer behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,rgba(180,83,9,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_10%_100%,rgba(232,227,217,0.9),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-border)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-full max-w-7xl items-center px-6 py-12 md:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-5">
          <div className="min-w-0 max-w-2xl">
            <p className="font-work-sans text-sm font-medium tracking-wide text-[var(--color-primary)]">
              Solstice Grid Systems
            </p>
            <h1 className="mt-4 font-outfit text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-[var(--color-foreground)] md:max-w-[17ch] md:text-6xl">
              Architectural Solar Arrays in Austin
            </h1>
            <p className="mt-5 max-w-[46ch] font-work-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80 md:text-lg">
              Custom solar roof arrays designed around the architecture of your
              Austin property.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote="Architectural Solar Arrays in Austin"
                data-quote-mode="book"
                className="inline-flex h-11 min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
              >
                Book a Site Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex h-11 min-h-[44px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--color-border)] bg-transparent px-5 font-work-sans text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-surface)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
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
