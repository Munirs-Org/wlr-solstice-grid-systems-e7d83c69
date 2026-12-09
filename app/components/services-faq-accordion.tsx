import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What does an architectural solar array include?",
    a: "Each system includes a custom roof array layout, low-profile mounting, inverters, permitting support, and full commissioning. We design the array around your roof planes so the installation reads as part of the architecture, not an add-on.",
  },
  {
    q: "Can battery storage be added to an existing solar system?",
    a: "Yes. We retrofit lithium battery storage onto most existing solar arrays, sizing capacity around your evening loads, backup priorities, and utility rate structure. Where practical, we integrate storage with EV charging into a single home energy system.",
  },
  {
    q: "How long does a typical residential project take?",
    a: "Most residential projects move from design to commissioning in a few months, with timing driven by permitting and utility interconnection rather than installation labor. Roof work itself is usually complete in a matter of days.",
  },
  {
    q: "Do you work on commercial properties?",
    a: "We design commercial solar-plus-storage and microgrid systems for offices, retail, and light industrial properties across Central Texas, including load analysis, demand-charge reduction strategy, and ongoing monitoring.",
  },
  {
    q: "Which areas do you serve?",
    a: "We design and install throughout Austin, TX, West Lake Hills, Round Rock, and Cedar Park. If your property sits just outside those cities, reach out and we will confirm feasibility.",
  },
];

export default function ServicesFaqAccordion() {
  return (
    <section
      id="services-faq"
      aria-labelledby="services-faq-heading"
      className="w-full bg-[var(--color-surface-alt)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          <div>
            <p className="font-work-sans text-xs font-medium uppercase tracking-wide text-[var(--color-primary)]">
              FAQ
            </p>
            <h2
              id="services-faq-heading"
              className="mt-2 font-outfit text-3xl font-semibold text-[var(--color-foreground)] md:text-4xl"
            >
              Questions About Solar and Storage
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`faq-${i}`}
                className="border-b border-[var(--color-border)]"
              >
                <AccordionTrigger className="py-4 text-left font-work-sans text-base font-medium text-[var(--color-foreground)] hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 font-work-sans text-sm leading-relaxed text-[var(--color-foreground)]/70">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div>
            <Link
              href="/faq"
              className="inline-flex h-10 items-center font-work-sans text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline"
            >
              View all FAQs →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
