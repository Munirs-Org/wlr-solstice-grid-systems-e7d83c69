import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Card = {
  title: string;
  copy: string;
  span: string;
  motif: "array" | "battery" | "ev" | "commercial";
  motifSide: "left" | "right";
};

const cards: Card[] = [
  {
    title: "Architectural Solar Roof Arrays",
    copy: "Custom arrays designed around your roof.",
    span: "md:col-span-8",
    motif: "array",
    motifSide: "left",
  },
  {
    title: "Whole-Home Battery Storage",
    copy: "Lithium battery systems designed for your home.",
    span: "md:col-span-4",
    motif: "battery",
    motifSide: "right",
  },
  {
    title: "EV Microgrid Integration",
    copy: "EV charging integrated into your property's energy system.",
    span: "md:col-span-6",
    motif: "ev",
    motifSide: "left",
  },
  {
    title: "Commercial Solar Plus Storage",
    copy: "Solar and battery storage designed for commercial properties.",
    span: "md:col-span-6",
    motif: "commercial",
    motifSide: "right",
  },
];

function Motif({ kind }: { kind: Card["motif"] }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-28 w-full min-w-[120px] overflow-hidden rounded-[var(--radius-md)] border border-[#dcd6ca] bg-[#e8e3d9] md:h-full md:min-h-[140px]"
    >
      {kind === "array" && (
        <div className="absolute inset-0 grid grid-cols-4 gap-1 p-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-[3px] bg-[#1a1917]/80" />
          ))}
        </div>
      )}
      {kind === "battery" && (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="h-20 w-10 rounded-md border-2 border-[#1a1917]/70 bg-[#f2efe8]">
            <div className="mx-auto mt-2 h-10 w-4 rounded-sm bg-[#b45309]" />
          </div>
        </div>
      )}
      {kind === "ev" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-16 w-24 rounded-full border-2 border-[#1a1917]/70">
            <div className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#b45309]" />
          </div>
        </div>
      )}
      {kind === "commercial" && (
        <div className="absolute inset-0 flex items-end justify-center gap-1 p-4">
          <div className="h-10 w-6 bg-[#1a1917]/70" />
          <div className="h-16 w-6 bg-[#1a1917]/80" />
          <div className="h-12 w-6 bg-[#1a1917]/60" />
        </div>
      )}
    </div>
  );
}

export default function WlrTemplatesLocalServicesServiceBento() {
  return (
    <section
      id="system-options"
      aria-labelledby="system-options-heading"
      className="w-full bg-[#f2efe8] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="system-options-heading"
            className="font-outfit text-3xl font-semibold tracking-tight text-[#1a1917]"
          >
            Solar, Storage, and EV Systems
          </h2>
          <p className="mt-3 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
            Explore what Solstice Grid Systems designs for homes and commercial
            properties.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`${card.span} min-w-0 rounded-[var(--radius-lg)] border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-colors hover:border-[#b45309]/40`}
            >
              <div
                className={`flex min-w-0 flex-col gap-5 ${
                  card.motifSide === "left"
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                <div className="w-full shrink-0 md:w-40">
                  <Motif kind={card.motif} />
                </div>
                <div className="min-w-0 flex-1">
                  <div aria-hidden="true" className="mb-3 flex gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]/30" />
                  </div>
                  <h3 className="font-outfit text-lg font-semibold tracking-tight text-[#1a1917]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
                    {card.copy}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4 transition-colors hover:text-[#1a1917] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
