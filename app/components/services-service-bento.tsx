import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesServiceBento() {
  return (
    <section
      id="service-catalog"
      aria-labelledby="service-catalog-heading"
      className="bg-surface py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-work-sans text-xs font-medium uppercase tracking-wide text-[#b45309]">
            Services
          </p>
          <h2
            id="service-catalog-heading"
            className="mt-3 text-balance font-outfit text-3xl font-semibold text-[#1a1917] md:text-4xl"
          >
            Explore Architectural Solar Services
          </h2>
          <p className="mt-4 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
            Custom solar roof arrays, whole-home battery storage, EV
            microgrid integration, and commercial solar-plus-storage systems,
            designed around each property in Austin, West Lake Hills, Round
            Rock, and Cedar Park.
          </p>
        </div>

        <div className="mt-10 md:mt-14">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
