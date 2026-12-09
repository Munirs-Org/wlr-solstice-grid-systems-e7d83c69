import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Where do you work?",
    answer:
      "Solstice Grid Systems serves Austin, West Lake Hills, Round Rock, and Cedar Park. Every project begins with a site assessment of your roof planes, shading, and electrical service.",
  },
  {
    question: "Can I plan for solar and battery storage together?",
    answer:
      "Yes. Solstice Grid Systems offers custom solar roof arrays and whole-home lithium battery storage designed as one system, so your array, inverter, and battery capacity are sized to work together from day one.",
  },
];

export default function WlrTemplatesServicesServiceFaq() {
  return (
    <section
      id="service-questions"
      aria-labelledby="service-questions-heading"
      className="wlr-bg-editorial-rules bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div className="min-w-0">
            <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[#b45309]">
              FAQ
            </p>
            <h2
              id="service-questions-heading"
              className="mt-3 font-outfit text-3xl font-semibold leading-tight text-[#1a1917]"
            >
              Solar Planning Questions
            </h2>
            <p className="mt-4 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/70">
              Short answers to the questions property owners ask most before
              designing a solar and storage system.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-1 font-work-sans text-sm font-medium text-[#b45309] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
            >
              View all FAQs
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-b border-[#dcd6ca]"
                >
                  <AccordionTrigger className="py-4 text-left font-work-sans font-medium text-[#1a1917] hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 font-work-sans text-sm leading-relaxed text-[#1a1917]/70">
                    {faq.answer}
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
