export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-editorial-rules relative overflow-hidden bg-background"
    >
      <div className="relative flex min-h-[calc(100svh-var(--site-header-height))] items-center justify-center">
        {/* Background image layer */}
        <div className="absolute inset-0">
          <img
            src="/assets/images/contact__hero__background.jpg"
            alt="Solstice Grid Systems hero"
            loading="eager"
            decoding="sync"
            className="hidden h-full w-full object-cover object-center md:block"
          />
          <img
            src="/assets/images/contact__hero__background-2.jpg"
            alt="Solstice Grid Systems hero"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center md:hidden"
          />
          {/* Directional contrast scrim: darker at top for copy, easing over the roof array */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
          />
        </div>

        {/* Centered copy */}
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center md:px-12">
          <p className="font-work-sans text-sm font-medium uppercase tracking-[0.18em] text-white/85">
            Site Assessments in Austin
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-4 font-outfit text-3xl font-semibold leading-tight tracking-tight text-[#14161a] sm:text-5xl lg:text-6xl"
          >
            Contact Solstice Grid Systems
          </h1>
          <p className="mt-5 max-w-lg font-work-sans text-base leading-relaxed text-white/90 md:text-lg">
            Request a site assessment for solar, battery storage, or EV charging
            at your Austin-area property.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-primary px-6 font-work-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            >
              Request a Site Assessment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
