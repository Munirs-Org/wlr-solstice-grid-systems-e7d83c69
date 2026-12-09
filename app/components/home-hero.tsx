import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="wlr-bg-editorial-rules relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-[#faf8f4] py-12 md:py-16"
    >
      <picture className="absolute inset-0 h-full w-full">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/images/home__hero__background-2.jpg"
        />
        <img
          src="/assets/images/home__hero__background.jpg"
          alt="Solstice Grid Systems hero"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-white/90">
          Solstice Grid Systems
        </p>
        <h1
          id="home-hero-heading"
          className="font-outfit mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#14161a] md:text-6xl"
        >
          Architectural Solar in Austin
        </h1>
        <p className="font-work-sans mt-4 max-w-[56ch] text-base font-normal text-white/90 md:text-lg">
          Solstice Grid Systems designs custom solar roof arrays, whole-home
          battery storage, and EV charging integration for modern properties.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            Book a Site Assessment
          </button>
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/70 bg-transparent px-5 font-work-sans text-sm font-medium text-[#14161a] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
