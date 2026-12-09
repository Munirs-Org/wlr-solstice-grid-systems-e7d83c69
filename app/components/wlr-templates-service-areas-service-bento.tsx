import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type SystemCard = {
  title: string;
  description: string;
  span: string;
  split?: boolean;
};

const cards: SystemCard[] = [
  {
    title: "Architectural Solar Roof Arrays",
    description:
      "Custom panel layouts designed around your rooflines, finishes, and how the home presents from the street.",
    span: "md:col-span-8",
  },
  {
    title: "Whole-Home Battery Storage",
    description:
      "Lithium storage sized to keep essential loads running when the grid goes down.",
    span: "md:col-span-4",
  },
  {
    title: "EV Microgrid Integration",
    description:
      "Connect vehicle charging with your property's energy system so charging follows production and storage.",
    span: "md:col-span-6",
    split: true,
  },
  {
    title: "Commercial Solar-Plus-Storage",
    description:
      "Pair on-site generation with battery storage to reduce demand charges and keep your building resilient.",
    span: "md:col-span-6",
    split: true,
  },
];

function CardInner({ card }: { card: SystemCard }) {
  if (card.split) {
    return (
      <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-stretch">
        <div className="min-w-0 shrink-0 border-b border-[#dcd6ca] pb-4 md:w-44 md:border-b-0 md:border-r md:pb-0 md:pr-6">
          <p className="font-work-sans text-sm font-medium uppercase tracking-wide text-[#b45309]">
            System
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-outfit text-xl font-semibold text-[#1a1917] group-hover:underline">
            {card.title}
          </h3>
          <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/75">
            {card.description}
          </p>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="h-5 w-5 shrink-0 self-start text-[#b45309]"
        />
      </div>
    );
  }
  return (
    <div className="min-w-0">
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-2.5 inline-block h-2 w-2 shrink-0 rounded-full bg-[#b45309]"
        />
        <h3 className="min-w-0 font-outfit text-2xl font-semibold text-[#1a1917] group-hover:underline">
          {card.title}
        </h3>
        <ArrowUpRight
          aria-hidden="true"
          className="ml-auto mt-1 h-5 w-5 shrink-0 text-[#b45309]"
        />
      </div>
      <p className="mt-3 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/75">
        {card.description}
      </p>
    </div>
  );
}

export default function WlrTemplatesServiceAreasServiceBento() {
  return (
    <section
      id="local-systems"
      aria-labelledby="local-systems-heading"
      className="w-full bg-[#f2efe8] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="local-systems-heading"
            className="font-outfit text-3xl font-semibold text-[#1a1917]"
          >
            Solar and Storage Systems
          </h2>
          <p className="mt-3 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/75">
            Explore systems for modern homes and commercial properties in
            Austin and the surrounding communities we serve.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          {cards.map((card) => (
            <Link
              key={card.title}
              href="/services"
              className="group block min-w-0 rounded-[14px] border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-colors hover:border-[#b45309]/40 focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8] focus-visible:outline-none md:p-8"
              style={card.span.includes("8") ? undefined : undefined}
            >
              <CardInner card={card} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
