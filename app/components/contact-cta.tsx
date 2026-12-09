"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCta() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      id="closing-assessment"
      aria-labelledby="closing-assessment-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="closing-assessment-heading"
            className="font-outfit max-w-2xl text-3xl font-semibold tracking-tight text-[var(--primary-foreground)] md:text-4xl"
          >
            Start With a Site Assessment
          </h2>
          <p className="font-work-sans max-w-xl text-base leading-relaxed text-[var(--primary-foreground)]/90">
            Share your plans for solar, storage, or charging, even if you
            haven&apos;t chosen a system yet.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              className="font-work-sans inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-white px-5 text-sm font-medium text-[var(--primary)] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Site Assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="font-work-sans inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/60 px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
