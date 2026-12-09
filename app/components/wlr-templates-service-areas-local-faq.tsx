import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What should I share before an assessment?",
    a: "Tell us where the property is and whether you are considering solar, battery storage, EV charging, or a combined system. A few photos of the roof and electrical panel help us prepare before we visit.",
  },
  {
    q: "Do permit requirements vary?",
    a: "Requirements depend on the property jurisdiction and system design. We handle the permitting path for each city we serve so the plan matches local review expectations.",
  },
  {
    q: "What affects the project schedule?",
    a: "Design scope, equipment availability, and any required approvals can influence timing. We outline a realistic sequence after the site assessment so you know what to expect.",
  },
];

export default function WlrTemplatesServiceAreasLocalFaq() {
  return (
    <section
      id="local-planning"
      aria-labelledby="local-planning-heading"
      className="w-full bg-[var(--color-surface-alt)] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[2fr_3fr] gap-8">
          <div className="min-w-0">
            <p className="font-work-sans text-sm font-medium text-[var(--color-primary)]">
              Local planning
            </p>
            <h2
              id="local-planning-heading"
              className="mt-2 font-outfit text-3xl font-semibold text-[var(--color-foreground)]"
            >
              Planning Solar in Austin, TX
            </h2>
            <p className="mt-3 font-work-sans text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
              Serving Austin, TX, West Lake Hills, Round Rock, and Cedar Park.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center rounded-[var(--radius-md)] px-5 font-work-sans text-sm font-medium text-[var(--color-primary)] underline underline-offset-4 transition-colors hover:text-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              Contact Our Team
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible>
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-[var(--color-border)]"
                >
                  <AccordionTrigger className="py-4 text-left font-work-sans text-base font-medium text-[var(--color-foreground)] hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 font-work-sans text-sm leading-relaxed text-[var(--color-foreground)]/75">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
