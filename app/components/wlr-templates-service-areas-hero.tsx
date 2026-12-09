import Link from "next/link";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      id="local-hero"
      className="wlr-bg-editorial-rules bg-background py-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:px-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
        {/* Left: CSS roofline study (decorative, hidden from AT) */}
        <div
          aria-hidden="true"
          className="relative order-2 min-h-[240px] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface md:min-h-[320px] lg:order-1 lg:min-h-[420px]"
        >
          {/* soft daylight wash */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent" />
          {/* roof planes */}
          <div className="absolute bottom-[18%] left-[8%] h-[26%] w-[52%] -skew-x-12 rounded-[var(--radius-sm)] bg-[#1a1917]/85" />
          <div className="absolute bottom-[18%] right-[8%] h-[26%] w-[34%] skew-x-12 rounded-[var(--radius-sm)] bg-[#1a1917]/70" />
          {/* panel rows on the main plane */}
          <div className="absolute bottom-[24%] left-[14%] flex w-[38%] gap-[3%]">
            <div className="h-10 flex-1 rounded-[var(--radius-sm)] bg-[#2b2a27]" />
            <div className="h-10 flex-1 rounded-[var(--radius-sm)] bg-[#2b2a27]" />
            <div className="h-10 flex-1 rounded-[var(--radius-sm)] bg-[#2b2a27]" />
          </div>
          {/* amber rule accents */}
          <div className="absolute bottom-[16%] left-[8%] h-px w-[84%] bg-[#b45309]/60" />
          <div className="absolute bottom-[44%] left-[8%] h-px w-[52%] bg-border" />
          <div className="absolute left-[8%] top-[18%] h-px w-[36%] bg-border" />
          {/* wall + ground hints */}
          <div className="absolute bottom-0 left-0 h-[18%] w-full bg-[#e8e3d9]" />
          <div className="absolute bottom-[18%] left-[46%] h-[20%] w-[3%] rounded-t-[var(--radius-sm)] bg-[#dcd6ca]" />
        </div>

        {/* Right: copy column */}
        <div className="order-1 min-w-0 lg:order-2">
          <p className="font-work-sans text-sm font-medium tracking-wide text-[#b45309]">
            Solstice Grid Systems
          </p>
          <h1 className="mt-3 max-w-[19ch] text-balance font-outfit text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Architectural Solar in Austin, TX
          </h1>
          <p className="mt-4 max-w-[46ch] font-work-sans text-base font-normal leading-relaxed text-foreground/80">
            Custom solar, battery storage, and EV charging integration for
            homes and businesses in Austin, West Lake Hills, Round Rock, and
            Cedar Park.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-primary px-5 font-work-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-border bg-transparent px-5 font-work-sans text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
