import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function FaqHero() {
  return (
    <section
      id="faq-hero"
      aria-labelledby="faq-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height))] items-center justify-center overflow-hidden bg-background"
    >
      <img
        src="/assets/images/faq__hero__background.jpg"
        alt="Solstice Grid Systems hero"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center md:px-12 md:py-16">
        <p className="font-work-sans text-sm font-medium uppercase tracking-wide text-white/85">
          Solstice Grid Systems
        </p>
        <h1
          id="faq-hero-heading"
          className="mt-3 font-outfit text-4xl font-semibold leading-tight text-balance text-[#14161a] sm:text-5xl lg:text-6xl"
        >
          Architectural Solar FAQ
        </h1>
        <p className="mt-4 max-w-[46ch] font-work-sans text-base font-normal text-pretty text-white/90 md:text-lg">
          Get answers about custom solar roofs, whole-home battery backup, EV
          charging, and commercial solar-plus-storage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-primary px-5 font-work-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            Book a Site Assessment
          </button>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/70 bg-transparent px-5 font-work-sans text-sm font-medium text-[#14161a] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            Explore Services
          </Link>
        </div>
        <Link
          href="/faq#solar-questions"
          className="mt-8 inline-flex items-center gap-1.5 font-work-sans text-sm font-medium text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
        >
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
          Jump to questions
        </Link>
      </div>
    </section>
  );
}
