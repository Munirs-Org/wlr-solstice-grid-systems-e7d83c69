import Link from "next/link";

const cards = [
  {
    title: "Architectural Solar Arrays",
    body: "Low-profile modules aligned with the roof planes, planned around the architecture rather than over it.",
    href: "/services/architectural-solar-arrays",
    img: "/assets/images/faq__features__card-image.jpg",
    alt: "Solar modules aligned with the roof planes of a modern home",
    span: "md:col-span-8",
    layout: "row" as const,
  },
  {
    title: "Whole Home Battery Storage",
    body: "Lithium storage sized to your load profile for outage protection and evening self-consumption.",
    href: "/services/whole-home-battery-storage",
    img: "/assets/images/faq__features__card-image-2.jpg",
    alt: "Residential battery units mounted against a utility wall",
    span: "md:col-span-4",
    layout: "stack" as const,
  },
  {
    title: "EV Charger Integration",
    body: "Level 2 charging wired into the same system design, so vehicles and the home share one energy plan.",
    href: "/services/ev-charger-integration",
    img: "/assets/images/contact__features__card-image-3.jpg",
    alt: "Charging cable connecting a wall-mounted charger to a parked electric vehicle",
    span: "md:col-span-6",
    layout: "row" as const,
    flip: true,
  },
  {
    title: "Commercial Microgrids",
    body: "Solar-plus-storage systems for commercial properties with demand charges and uptime requirements.",
    href: "/services/commercial-microgrids",
    img: "/assets/images/faq__features__card-image-4.jpg",
    alt: "Outdoor battery storage cabinets beside a commercial building",
    span: "md:col-span-6",
    layout: "row" as const,
    flip: false,
  },
];

export default function FaqSystemBento() {
  return (
    <section id="system-options" className="py-12 md:py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-work-sans text-sm font-medium text-[#b45309]">
          What We Design
        </p>
        <h2 className="mt-2 font-outfit text-3xl font-semibold text-foreground md:text-4xl">
          Solar and Storage Systems
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:outline-none ${
                card.layout === "row" ? "md:flex-row" : ""
              } ${card.span}`}
            >
              <div
                className={`min-w-[120px] overflow-hidden ${
                  card.layout === "row"
                    ? `${card.flip ? "md:order-2" : ""} aspect-[16/9] md:aspect-auto md:w-3/5`
                    : "aspect-[16/10]"
                }`}
              >
                <img
                  src={card.img}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-6">
                <h3 className="line-clamp-2 text-balance font-outfit text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 font-work-sans text-base font-normal text-[#1a1917]/75">
                  {card.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-work-sans text-sm font-medium text-[#b45309]">
                  Explore
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
