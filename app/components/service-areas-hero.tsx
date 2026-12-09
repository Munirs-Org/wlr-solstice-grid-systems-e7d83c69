import Link from "next/link";

export default function ServiceAreasHero() {
  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="relative isolate flex min-h-[calc(100svh-var(--site-header-height,4rem))] items-start justify-center overflow-hidden bg-[#faf8f4] py-12"
    >
      <picture aria-hidden="true">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/images/home__hero__background-2.jpg"
        />
        <img
          src="/assets/images/home__hero__background.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
      </picture>
      {/* Soft warm-white gradient over the sky, fading before the roof array */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-3/5 bg-gradient-to-b from-[#faf8f4]/95 via-[#faf8f4]/70 to-transparent"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start justify-items-center gap-6 px-6 md:px-12">
        <div className="flex max-w-2xl flex-col items-center gap-6 pt-10 text-center md:pt-16">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[#b45309]">
            Central Texas Coverage
          </p>
          <h1
            id="service-areas-hero-heading"
            className="font-outfit max-w-[16ch] text-balance text-4xl font-semibold leading-[1.05] text-[#1a1917] md:text-6xl lg:text-7xl"
          >
            Architectural Solar Service Areas
          </h1>
          <p className="font-work-sans max-w-[42ch] text-pretty text-base leading-relaxed text-[#1a1917]/80 md:text-lg">
            Solstice Grid Systems designs solar, battery storage, and EV
            charging systems for homes and businesses in the Austin area.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[#b45309] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#b45309]/90 focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-[#dcd6ca] bg-transparent px-5 font-work-sans text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
