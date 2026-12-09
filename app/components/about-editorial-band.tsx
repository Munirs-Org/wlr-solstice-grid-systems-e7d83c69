export default function AboutEditorialBand() {
  return (
    <section
      id="local-approach"
      aria-labelledby="local-approach-heading"
      className="wlr-bg-dots bg-[var(--color-surface-alt)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div className="md:pt-6">
            <p className="font-work-sans text-sm font-medium text-[#b45309]">
              Our Approach
            </p>
            <h2
              id="local-approach-heading"
              className="font-outfit mt-2 text-balance text-3xl font-semibold text-[#1a1917] md:text-4xl"
            >
              Designed Around the Property
            </h2>
          </div>
          <div>
            <p className="font-work-sans max-w-[58ch] text-base leading-relaxed text-[#1a1917]">
              We design systems for homes and commercial properties in Austin,
              TX, West Lake Hills, Round Rock, and Cedar Park. Every array,
              battery, and EV circuit is planned against the actual roof
              planes, electrical service, and daily usage of the property it
              serves, so the finished system reads as part of the architecture
              rather than an addition to it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
