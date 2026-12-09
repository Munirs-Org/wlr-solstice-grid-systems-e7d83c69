export default function ServicesEditorialBand() {
  return (
    <section
      id="assessment-overview"
      aria-labelledby="assessment-overview-heading"
      className="border-y border-[#dcd6ca] bg-[#faf8f4] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 text-center">
          <p className="font-work-sans text-xs font-medium uppercase tracking-[0.18em] text-[#b45309]">
            System Design
          </p>
          <h2
            id="assessment-overview-heading"
            className="font-outfit text-3xl font-semibold text-[#1a1917]"
          >
            What Shapes Your System Design
          </h2>
          <p className="text-pretty font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
            Start with the property: roof layout, energy needs, and vehicle charging plans help
            determine the right mix of solar and storage.
          </p>
        </div>
      </div>
    </section>
  );
}
