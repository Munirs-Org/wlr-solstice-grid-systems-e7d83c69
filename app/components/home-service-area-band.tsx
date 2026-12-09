import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cities = ["Austin, TX", "West Lake Hills", "Round Rock", "Cedar Park"];

export default function HomeServiceAreaBand() {
  return (
    <section
      id="local-coverage"
      aria-labelledby="local-coverage-heading"
      className="bg-[var(--color-surface-alt)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-5 text-center">
          <h2
            id="local-coverage-heading"
            className="font-outfit text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
          >
            Where We Design Solar Systems
          </h2>
          <p className="font-work-sans text-base font-normal text-[#1a1917]/80">
            Serving Austin, TX, West Lake Hills, Round Rock, and Cedar Park.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2" aria-label="Service areas">
            {cities.map((city, i) => (
              <li
                key={city}
                className="font-work-sans text-sm font-medium uppercase tracking-widest text-[#1a1917]/70"
              >
                {i > 0 && <span aria-hidden="true" className="mr-3 text-[#b45309]">·</span>}
                {city}
              </li>
            ))}
          </ul>
          <Link
            href="/service-areas"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[#1a1917] px-5 font-work-sans text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#1a1917] hover:text-white focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
          >
            View Service Areas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
