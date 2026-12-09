import Link from "next/link";

type ProjectCard = {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  span: string;
  split?: boolean;
};

const cards: ProjectCard[] = [
  {
    title: "Architectural Solar Roofs",
    description: "Custom arrays designed around your roof.",
    href: "/services/architectural-solar-arrays",
    image: "/assets/images/contact__features__card-image.jpg",
    alt: "Solar panels set into the roofline of a modern home.",
    span: "md:col-span-8",
  },
  {
    title: "Whole-Home Battery Storage",
    description: "Lithium battery systems for residential backup.",
    href: "/services/whole-home-battery-storage",
    image: "/assets/images/contact__features__card-image-2.jpg",
    alt: "Residential battery enclosures mounted on a clean wall.",
    span: "md:col-span-4",
  },
  {
    title: "EV Microgrid Integration",
    description: "Connect vehicle charging with your property's energy system.",
    href: "/services/ev-charger-integration",
    image: "/assets/images/contact__features__card-image-3.jpg",
    alt: "A wall-mounted charger plugged into an electric vehicle.",
    span: "md:col-span-6",
    split: true,
  },
  {
    title: "Commercial Solar and Storage",
    description: "Pair on-site solar generation with battery storage.",
    href: "/services/commercial-microgrids",
    image: "/assets/images/contact__features__card-image-4.jpg",
    alt: "Commercial battery storage cabinets beside a building.",
    span: "md:col-span-6",
    split: true,
  },
];

export default function ContactServiceBento() {
  return (
    <section
      id="project-types"
      aria-labelledby="project-types-heading"
      className="bg-surface py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-work-sans text-sm font-medium text-[#b45309]">
          Project types
        </p>
        <h2
          id="project-types-heading"
          className="mt-2 font-outfit text-3xl font-semibold text-[#1a1917] md:text-4xl"
        >
          Contact Solstice Grid Systems Directly
        </h2>
        <p className="mt-3 max-w-2xl font-work-sans text-base leading-relaxed text-[#1a1917]/80">
          Not sure what to request? Explore the four system types before telling
          us about your property.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {cards.map((card, index) => (
            <Link
              key={card.title}
              href={card.href}
              aria-label={card.title}
              className={`group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#faf8f4] transition-colors hover:border-[#b45309]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                card.split ? "md:flex-row" : `${card.span} md:flex-col`
              } ${!card.split ? card.span : ""}`}
            >
              <div
                className={`relative min-h-[180px] w-full overflow-hidden ${
                  card.split
                    ? `aspect-[4/3] md:aspect-auto md:min-h-[240px] md:w-1/2 ${
                        index === 3 ? "md:order-2" : ""
                      }`
                    : "aspect-[16/9]"
                }`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div
                className={`flex flex-1 flex-col p-6 ${
                  card.split ? "md:w-1/2 md:justify-center" : ""
                }`}
              >
                <h3 className="font-outfit text-xl font-semibold text-[#1a1917] group-hover:underline">
                  {card.title}
                </h3>
                <p className="mt-2 flex items-start gap-2 font-work-sans text-base leading-relaxed text-[#1a1917]/80">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#b45309]"
                  />
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
