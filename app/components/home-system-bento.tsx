"use client";

import Link from "next/link";

type SystemCard = {
  title: string;
  summary: string;
  href: string;
  image: string;
  alt: string;
};

const cards: SystemCard[] = [
  {
    title: "Architectural Solar Arrays",
    summary:
      "Low-profile roof arrays engineered to follow the lines of the home, from standing-seam metal to tile and flat membranes.",
    href: "/services/architectural-solar-arrays",
    image: "/assets/images/home__product-grid__card-image.jpg",
    alt: "Solar panels aligned with the sloped roof of a modern home.",
  },
  {
    title: "Whole Home Battery Storage",
    summary:
      "Lithium battery systems sized to carry essential loads through outages and shift solar into evening hours.",
    href: "/services/whole-home-battery-storage",
    image: "/assets/images/home__product-grid__card-image-2.jpg",
    alt: "Home battery units mounted in a row with conduit beside them.",
  },
  {
    title: "EV Charger Integration",
    summary:
      "Level 2 charging wired into the same energy plan as your array and battery, ready for scheduled overnight charging.",
    href: "/services/ev-charger-integration",
    image: "/assets/images/home__product-grid__card-image-3.jpg",
    alt: "A wall-mounted charger plugged into an electric vehicle in a driveway.",
  },
  {
    title: "Commercial Microgrids",
    summary:
      "Solar-plus-storage systems for commercial properties that need predictable energy costs and backup capacity.",
    href: "/services/commercial-microgrids",
    image: "/assets/images/home__product-grid__card-image-4.jpg",
    alt: "Outdoor battery cabinets beside a commercial building with rooftop solar panels.",
  },
];

function openQuote(title: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", { detail: { service: title, mode: "quote" } })
  );
}

function QuoteButton({ title }: { title: string }) {
  return (
    <button
      type="button"
      onClick={() => openQuote(title)}
      className="relative z-10 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#b45309] px-5 font-work-sans text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[#b45309]/90 focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
    >
      Request Quote
    </button>
  );
}

function CardMedia({ image, alt, className }: { image: string; alt: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[10px] border border-[#dcd6ca] bg-[#e8e3d9] ${className}`}>
      <img
        src={image}
        alt={alt}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

export default function HomeSystemBento() {
  return (
    <section id="system-options" className="w-full bg-[#f2efe8] py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[#b45309]">
            System Options
          </p>
          <h2 className="mt-3 font-outfit text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
            Explore Architectural Solar in Austin
          </h2>
          <p className="mt-4 font-work-sans text-base leading-relaxed text-[#1a1917]/80">
            Compare roof arrays, battery storage, and EV charging options for homes and commercial properties.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Solar: 8 columns */}
          <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-white transition-colors hover:border-[#b45309]/40 focus-within:border-[#b45309]/40 lg:col-span-8">
            <Link
              href={cards[0].href}
              className="absolute inset-0 z-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              aria-label={cards[0].title}
            >
              <span className="sr-only">{cards[0].title}</span>
            </Link>
            <CardMedia image={cards[0].image} alt={cards[0].alt} className="aspect-[16/9] w-full" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-outfit text-xl font-semibold tracking-tight text-[#1a1917]">
                {cards[0].title}
              </h3>
              <p className="mt-2 font-work-sans text-sm leading-relaxed text-[#1a1917]/75">
                {cards[0].summary}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                <QuoteButton title={cards[0].title} />
                <span className="font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4">
                  View details
                </span>
              </div>
            </div>
          </article>

          {/* Battery: 4 columns */}
          <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-white transition-colors hover:border-[#b45309]/40 focus-within:border-[#b45309]/40 lg:col-span-4">
            <Link
              href={cards[1].href}
              className="absolute inset-0 z-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              aria-label={cards[1].title}
            >
              <span className="sr-only">{cards[1].title}</span>
            </Link>
            <CardMedia image={cards[1].image} alt={cards[1].alt} className="aspect-[16/9] w-full lg:aspect-auto lg:h-full lg:min-h-[280px]" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-outfit text-xl font-semibold tracking-tight text-[#1a1917]">
                {cards[1].title}
              </h3>
              <p className="mt-2 font-work-sans text-sm leading-relaxed text-[#1a1917]/75">
                {cards[1].summary}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                <QuoteButton title={cards[1].title} />
                <span className="font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4">
                  View details
                </span>
              </div>
            </div>
          </article>

          {/* EV: 6 columns, inset split */}
          <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-white p-4 transition-colors hover:border-[#b45309]/40 focus-within:border-[#b45309]/40 lg:col-span-6">
            <Link
              href={cards[2].href}
              className="absolute inset-0 z-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              aria-label={cards[2].title}
            >
              <span className="sr-only">{cards[2].title}</span>
            </Link>
            <div className="flex h-full min-w-0 flex-col gap-4 md:flex-row">
              <CardMedia image={cards[2].image} alt={cards[2].alt} className="aspect-[4/3] w-full shrink-0 md:aspect-auto md:w-1/2" />
              <div className="flex min-w-0 flex-1 flex-col p-2">
                <h3 className="font-outfit text-xl font-semibold tracking-tight text-[#1a1917]">
                  {cards[2].title}
                </h3>
                <p className="mt-2 font-work-sans text-sm leading-relaxed text-[#1a1917]/75">
                  {cards[2].summary}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <QuoteButton title={cards[2].title} />
                  <span className="font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4">
                    View details
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Commercial: 6 columns, inset split */}
          <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-white p-4 transition-colors hover:border-[#b45309]/40 focus-within:border-[#b45309]/40 lg:col-span-6">
            <Link
              href={cards[3].href}
              className="absolute inset-0 z-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              aria-label={cards[3].title}
            >
              <span className="sr-only">{cards[3].title}</span>
            </Link>
            <div className="flex h-full min-w-0 flex-col gap-4 md:flex-row">
              <CardMedia image={cards[3].image} alt={cards[3].alt} className="aspect-[4/3] w-full shrink-0 md:aspect-auto md:w-1/2" />
              <div className="flex min-w-0 flex-1 flex-col p-2">
                <h3 className="font-outfit text-xl font-semibold tracking-tight text-[#1a1917]">
                  {cards[3].title}
                </h3>
                <p className="mt-2 font-work-sans text-sm leading-relaxed text-[#1a1917]/75">
                  {cards[3].summary}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <QuoteButton title={cards[3].title} />
                  <span className="font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4">
                    View details
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[#dcd6ca] bg-transparent px-5 font-work-sans text-sm font-medium whitespace-nowrap text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
