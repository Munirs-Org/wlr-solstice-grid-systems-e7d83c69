import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      id="service-hero"
      aria-labelledby="service-hero-heading"
      className="wlr-bg-diagonal relative isolate flex items-center justify-center overflow-hidden bg-[#faf8f4] py-12"
    >
      {/* Decorative drafting linework: diagonal hairlines fading toward a clear central field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(220,214,202,0.55)_0%,rgba(220,214,202,0)_38%,rgba(220,214,202,0)_62%,rgba(220,214,202,0.55)_100%)]" />
        <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(115deg,rgba(220,214,202,0.9)_0px,rgba(220,214,202,0.9)_1px,transparent_1px,transparent_56px)] [mask-image:linear-gradient(115deg,black_0%,transparent_35%,transparent_65%,black_100%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(25deg,rgba(220,214,202,0.9)_0px,rgba(220,214,202,0.9)_1px,transparent_1px,transparent_72px)] [mask-image:linear-gradient(115deg,black_0%,transparent_40%,transparent_60%,black_100%)]" />
        {/* Restrained roofline motif below the CTA field */}
        <svg
          viewBox="0 0 320 90"
          fill="none"
          className="absolute bottom-6 left-1/2 h-16 w-64 -translate-x-1/2 text-[#b45309] opacity-50 md:h-20 md:w-80"
        >
          <path
            d="M10 78 L160 18 L310 78"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 78 L52 52 L160 10 L268 52 L268 78"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          <path
            d="M96 78 L96 62 L224 62 L224 78"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 place-items-center gap-6 px-6 md:px-12">
        <div className="flex max-w-2xl flex-col items-center text-center">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[#b45309]">
            Solstice Grid Systems
          </p>
          <h1
            id="service-hero-heading"
            className="mt-4 max-w-[15ch] text-balance font-outfit text-4xl font-semibold leading-[1.05] text-[#1a1917] md:text-6xl"
          >
            Architectural Solar Arrays
          </h1>
          <p className="mt-5 max-w-[48ch] text-pretty font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80 md:text-lg">
            Custom solar roof arrays designed for homes and commercial
            properties in the Austin area.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Architectural Solar Arrays"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[#b45309] px-5 font-work-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#b45309]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Book a Site Assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-[#dcd6ca] bg-transparent px-5 font-work-sans text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
