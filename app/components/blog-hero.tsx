import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height))] items-center justify-center overflow-hidden bg-[#1a1917]"
    >
      <picture aria-hidden="true">
        <source media="(max-width: 767px)" srcSet="/assets/images/home__hero__background-2.jpg" />
        <img
          src="/assets/images/home__hero__background.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
      {/* Warm, localized contrast scrim behind centered copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />
      {/* Subtle editorial rules along the section edges only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-6 w-px bg-white/20 md:left-12" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-6 w-px bg-white/20 md:right-12" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-5 py-12 text-center md:px-8">
        <p className="font-work-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80">
          Solstice Grid Systems
        </p>
        <h1
          id="blog-hero-heading"
          className="font-outfit mt-4 max-w-[16ch] text-balance text-4xl font-semibold leading-[1.05] text-white md:text-6xl"
        >
          Architectural Solar Blog
        </h1>
        <p className="font-work-sans mt-5 max-w-[44ch] text-pretty text-base font-normal leading-relaxed text-white/90 md:text-lg">
          Planning notes on solar roofs, battery backup, and EV charging for homes and businesses in the Austin area.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            aria-haspopup="dialog"
            className="inline-flex h-11 min-w-[44px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            Book a Site Assessment
          </button>
          <Link
            href="/contact"
            className="inline-flex h-11 min-w-[44px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/60 px-5 font-work-sans text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
