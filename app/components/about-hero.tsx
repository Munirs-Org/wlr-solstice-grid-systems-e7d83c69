import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative isolate flex min-h-[calc(100svh-var(--site-header-height,4rem))] w-full items-center justify-center overflow-hidden bg-[#faf8f4]"
    >
      {/* Full-bleed background photograph with art-directed mobile crop */}
      <picture className="absolute inset-0 -z-10 h-full w-full">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/images/about__hero__background-2.jpg"
        />
        <img
          src="/assets/images/about__hero__background.jpg"
          alt="Daylight architectural photograph of a modern roof with a custom solar array"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>

      {/* Directional scrim: warm veil over the upper sky, fading before the roof */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#faf8f4]/95 via-[#faf8f4]/70 to-[#faf8f4]/10 md:to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <p className="font-work-sans text-sm font-medium tracking-wide text-[#b45309]">
            Architectural Solar and Storage
          </p>
          <h1
            id="about-hero-heading"
            className="font-outfit text-balance font-semibold leading-[1.04] tracking-tight text-[#1a1917] text-[clamp(1.75rem,6vw,4.5rem)] max-w-[13ch]"
          >
            About Solstice Grid Systems
          </h1>
          <p className="font-work-sans text-pretty text-base leading-relaxed text-[#1a1917]/80 md:text-lg max-w-[44ch]">
            We design solar, battery storage, and EV charging around the way
            your property uses energy.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#b45309] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#b45309]/90 focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] border border-[#dcd6ca] bg-transparent px-5 font-work-sans text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Contact Us
            </Link>
          </div>
          <noscript>
            <p className="font-work-sans text-sm text-[#1a1917]/70">
              Prefer email? Use our{" "}
              <Link href="/contact" className="underline">
                contact form
              </Link>{" "}
              to request a site assessment.
            </p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
