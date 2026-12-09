import { Check } from "lucide-react";

export default function ServicesHero() {
  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height,4rem))] items-center justify-center overflow-hidden bg-[#faf8f4] py-12"
    >
      <picture className="absolute inset-0 h-full w-full">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/images/home__hero__background-2.jpg"
        />
        <img
          src="/assets/images/home__hero__background.jpg"
          alt="Solar roof array on a modern home under a clear sky"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
      {/* Directional scrim: strongest behind the upper copy stack, easing toward the roof */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center md:px-12">
        <div className="flex max-w-2xl flex-col items-center gap-5">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-white/90">
            Solar and storage design
          </p>
          <h1
            id="services-hero-heading"
            className="mx-auto max-w-[16ch] text-balance font-outfit text-3xl font-semibold leading-[1.06] text-[#14161a] sm:text-5xl lg:text-6xl"
          >
            Architectural Solar Services
          </h1>
          <p className="mx-auto max-w-[36ch] text-pretty font-work-sans text-base font-normal leading-relaxed text-white/90">
            Custom solar, battery storage, and EV charging integration for
            homes and businesses in the Austin area.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              "Austin, TX",
              "West Lake Hills",
              "Round Rock",
              "Cedar Park",
            ].map((area) => (
              <li
                key={area}
                className="flex items-center gap-1.5 font-work-sans text-sm font-medium text-white/90"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 text-[#f2b063]"
                  strokeWidth={2.5}
                />
                {area}
              </li>
            ))}
          </ul>
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            className="mt-2 inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary,#b45309)] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#9a4708] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#b45309]"
          >
            Book a Site Assessment
          </button>
        </div>
      </div>
    </section>
  );
}
