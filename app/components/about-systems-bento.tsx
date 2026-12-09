import Image from "next/image";

const roofPoints = [
  "Roof arrays planned around slope, orientation, and shading",
  "Panel layouts kept flush with the architectural lines of the home",
];

const batteryPoints = [
  "Lithium storage sized to real household loads",
  "Wall-mounted units with clean, code-compliant conduit runs",
];

const splitCards = [
  {
    badge: "EV Charging",
    title: "EV Charger Integration",
    copy: "Chargers wired into the same system that powers the home, so vehicle charging draws from solar first and the grid only when it needs to.",
    image: "/assets/images/home__product-grid__card-image-3.jpg",
    alt: "A charging cable connects a wall-mounted charger to a parked electric vehicle.",
    imageFirst: true,
  },
  {
    badge: "Commercial",
    title: "Commercial Microgrids",
    copy: "Solar-plus-storage systems for commercial properties, designed around load profiles, backup priorities, and the way each building actually operates.",
    image: "/assets/images/about__features__card-image-4.jpg",
    alt: "Commercial battery cabinets sit on pads alongside a commercial building.",
    imageFirst: false,
  },
];

export default function AboutSystemsBento() {
  return (
    <section
      id="property-systems"
      aria-labelledby="property-systems-heading"
      className="bg-surface py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="property-systems-heading"
            className="font-outfit font-semibold text-balance text-3xl md:text-4xl text-foreground"
          >
            About Solstice Grid Systems Story
          </h2>
          <p className="mt-4 font-work-sans text-base leading-relaxed text-foreground/80">
            The property shapes the system, from the slope of the roof to where
            batteries and chargers can fit.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Wide roof-array card */}
          <article className="lg:col-span-7 min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card transition-colors hover:border-primary/40">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/assets/images/about__features__card-image.jpg"
                alt="Solar panels follow the slope of a modern home's roof."
                fill
                loading="eager"
                decoding="sync"
                className="object-cover"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
            <div className="p-6 md:p-8">
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium tracking-wide text-foreground/80">
                Roof Arrays
              </span>
              <h3 className="font-outfit font-semibold text-xl md:text-2xl text-foreground line-clamp-2 text-balance">
                Architectural Solar Arrays
              </h3>
              <ul className="mt-4 space-y-2.5">
                {roofPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 font-work-sans text-sm leading-relaxed text-foreground/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Narrow battery card */}
          <article className="lg:col-span-5 min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card transition-colors hover:border-primary/40">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/assets/images/about__features__card-image-2.jpg"
                alt="Residential battery units mounted on a clean wall with conduit routed beside them."
                fill
                loading="eager"
                decoding="sync"
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <div className="p-6 md:p-8">
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium tracking-wide text-foreground/80">
                Battery Storage
              </span>
              <h3 className="font-outfit font-semibold text-xl md:text-2xl text-foreground line-clamp-2 text-balance">
                Whole Home Battery Storage
              </h3>
              <ul className="mt-4 space-y-2.5">
                {batteryPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 font-work-sans text-sm leading-relaxed text-foreground/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Two split image-and-copy cards */}
          {splitCards.map((card) => (
            <article
              key={card.title}
              className="lg:col-span-6 min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card transition-colors hover:border-primary/40"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div
                  className={`relative aspect-[16/10] w-full min-h-[200px] sm:aspect-auto sm:min-h-[280px] ${
                    card.imageFirst ? "sm:order-1" : "sm:order-2"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    loading="eager"
                    decoding="sync"
                    className="object-cover"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div
                  className={`p-6 md:p-8 flex flex-col justify-center ${
                    card.imageFirst ? "sm:order-2" : "sm:order-1"
                  }`}
                >
                  <span className="mb-1.5 inline-flex max-w-full self-start truncate rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium tracking-wide text-foreground/80">
                    {card.badge}
                  </span>
                  <h3 className="font-outfit font-semibold text-xl md:text-2xl text-foreground line-clamp-2 text-balance">
                    {card.title}
                  </h3>
                  <p className="mt-3 font-work-sans text-sm leading-relaxed text-foreground/80">
                    {card.copy}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
