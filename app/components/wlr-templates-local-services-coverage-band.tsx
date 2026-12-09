import Link from "next/link";

export default function WlrTemplatesLocalServicesCoverageBand() {
  return (
    <section
      id="service-coverage"
      aria-labelledby="service-coverage-heading"
      className="wlr-bg-editorial-rules border-y border-[#dcd6ca] bg-[#e8e3d9] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-end md:gap-6">
          <div className="min-w-0">
            <h2
              id="service-coverage-heading"
              className="font-outfit text-2xl font-semibold tracking-tight text-[#1a1917]"
            >
              Serving Austin and Nearby Cities
            </h2>
            <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]">
              We serve Austin, TX, West Lake Hills, Round Rock, and Cedar Park.
            </p>
          </div>
          <div className="min-w-0 md:justify-self-end">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-1.5 font-work-sans text-sm font-medium text-[#b45309] underline underline-offset-4 transition-colors hover:text-[#8f4107] focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9] focus-visible:outline-none"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
