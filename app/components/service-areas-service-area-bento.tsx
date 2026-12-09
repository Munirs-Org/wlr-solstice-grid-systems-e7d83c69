import Link from "next/link";

const systems = [
  {
    id: "solar-arrays",
    href: "/services/architectural-solar-arrays",
    badge: "Solar",
    title: "Architectural Solar Arrays",
    copy: "Low-profile roof arrays planned around the lines of the home, from panel layout to conduit routing.",
    image: "/assets/images/contact__features__card-image.jpg",
    alt: "Solar panels following the roofline of a modern home",
    span: "md:col-span-7",
    split: false,
    reverse: false,
  },
  {
    id: "battery-storage",
    href: "/services/whole-home-battery-storage",
    badge: "Storage",
    title: "Whole Home Battery Storage",
    copy: "Lithium battery systems sized to keep essential circuits running through outages and peak-rate hours.",
    image: "/assets/images/about__features__card-image-2.jpg",
    alt: "Residential battery units mounted on a clean wall",
    span: "md:col-span-5",
    split: false,
    reverse: false,
  },
  {
    id: "ev-integration",
    href: "/services/ev-charger-integration",
    badge: "EV",
    title: "EV Charger Integration",
    copy: "Charger installation and microgrid integration that ties vehicle charging into the home's solar and storage.",
    image: "/assets/images/home__product-grid__card-image-3.jpg",
    alt: "Charging cable connected to a parked electric vehicle",
    span: "md:col-span-6",
    split: true,
    reverse: false,
  },
  {
    id: "commercial-microgrids",
    href: "/services/commercial-microgrids",
    badge: "Commercial",
    title: "Commercial Microgrids",
    copy: "Solar-plus-storage systems for commercial properties that need predictable energy costs and backup capacity.",
    image: "/assets/images/home__product-grid__card-image-4.jpg",
    alt: "Commercial battery cabinets beside the building they serve",
    span: "md:col-span-6",
    split: true,
    reverse: true,
  },
];

const cities = ["Austin, TX", "West Lake Hills", "Round Rock", "Cedar Park"];

export default function ServiceAreasServiceAreaBento() {
  return (
    <section
      id="systems-and-coverage"
      aria-labelledby="systems-and-coverage-heading"
      className="bg-background py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-primary">
            Systems and Coverage
          </p>
          <h2
            id="systems-and-coverage-heading"
            className="mt-3 font-outfit text-3xl font-semibold leading-tight text-balance text-foreground md:text-5xl"
          >
            Explore Architectural Solar Service Areas
          </h2>
          <p className="mt-4 font-work-sans text-base leading-relaxed text-foreground/70">
            Explore systems for homes and commercial properties, then check
            where we work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {systems.map((s) => (
            <article
              key={s.id}
              className={`${s.span} group relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card transition-colors hover:border-primary/40`}
            >
              <Link
                href={s.href}
                aria-labelledby={`${s.id}-title`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="sr-only">{s.title}</span>
              </Link>
              <div
                className={`flex h-full flex-col ${
                  s.split
                    ? `md:flex-row ${s.reverse ? "md:flex-row-reverse" : ""}`
                    : ""
                }`}
              >
                <div
                  className={`relative min-h-[200px] w-full overflow-hidden ${
                    s.split ? "md:w-1/2 md:min-h-[260px]" : ""
                  }`}
                >
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="eager"
                    decoding="sync"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div
                  className={`flex min-w-0 flex-1 flex-col p-6 ${
                    s.split ? "md:w-1/2 md:justify-center" : ""
                  }`}
                >
                  <span className="mb-1.5 inline-flex max-w-full items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium tracking-wide text-primary/90">
                    {s.badge}
                  </span>
                  <h3
                    id={`${s.id}-title`}
                    className="font-outfit text-xl font-semibold leading-snug text-foreground underline-offset-4 group-hover:underline group-focus-within:underline"
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 font-work-sans text-sm leading-relaxed text-foreground/70">
                    {s.copy}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[var(--radius-lg)] border border-border bg-surface p-6 md:p-8">
          <h3 className="font-outfit text-lg font-semibold text-foreground">
            Where We Design Solar Systems
          </h3>
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {cities.map((city) => (
              <li
                key={city}
                className="flex items-center justify-between gap-4 py-3 font-work-sans text-sm text-foreground"
              >
                <span className="min-w-0">{city}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-border bg-transparent px-5 font-work-sans text-sm font-medium text-foreground transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Ask About Your Property
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
