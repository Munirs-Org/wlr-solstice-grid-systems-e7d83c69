import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type QA = { q: string; a: string };
type Group = { id: string; label: string; items: QA[] };

const groups: Group[] = [
  {
    id: "faq-systems",
    label: "Systems",
    items: [
      {
        q: "What systems does Solstice Grid Systems design?",
        a: "We design custom architectural solar roof arrays, whole-home lithium battery storage, EV microgrid integration, and commercial solar-plus-storage systems for residential and commercial properties.",
      },
      {
        q: "Can solar and battery storage be designed together?",
        a: "Yes. We size the array and the battery bank as one system so daytime production, evening loads, and backup priorities work as a single plan rather than two separate purchases.",
      },
      {
        q: "Do you work on commercial properties?",
        a: "We design commercial solar-plus-storage systems, including microgrid configurations for businesses that need predictable energy costs and continuity during outages.",
      },
    ],
  },
  {
    id: "faq-design",
    label: "Design",
    items: [
      {
        q: "How does the design process start?",
        a: "Every project starts with a site assessment. We review roof geometry, orientation, shading, electrical capacity, and how your household or business actually uses power before proposing a layout.",
      },
      {
        q: "Will the panels match my roofline?",
        a: "Architectural integration is the core of our work. Arrays are laid out to follow the roof's planes and sightlines, with low-profile mounting and clean conduit routing.",
      },
      {
        q: "What if my roof has unusual angles or limited sun?",
        a: "Complex rooflines and partial shading are exactly why we model each property individually. We will tell you honestly what a given plane can produce before you commit.",
      },
    ],
  },
  {
    id: "faq-installation",
    label: "Installation",
    items: [
      {
        q: "How long does a typical installation take?",
        a: "Most residential projects are installed within a few working days once permits and equipment are in place. Commercial timelines vary with system size and utility requirements.",
      },
      {
        q: "Do you handle permitting and utility interconnection?",
        a: "Yes. We prepare permit packages and manage interconnection applications with the utility so the paperwork does not land on you.",
      },
      {
        q: "Will I lose power during installation?",
        a: "Planned shutdowns are brief and scheduled with you in advance. In most cases your power stays on for the majority of the work.",
      },
    ],
  },
  {
    id: "faq-care",
    label: "Care",
    items: [
      {
        q: "What maintenance does a solar system need?",
        a: "Very little. We offer maintenance and monitoring services that track production, inspect connections, and catch issues before they affect output.",
      },
      {
        q: "Can you service a system another company installed?",
        a: "In most cases, yes. We can assess an existing array, bring monitoring up to standard, and take over ongoing care.",
      },
      {
        q: "How do I know the system is performing as designed?",
        a: "Monitoring gives you production data you can actually read. We review it with you after commissioning so you know what normal looks like.",
      },
    ],
  },
];

export default function FaqTopicAccordion() {
  return (
    <section
      id="solar-questions"
      aria-labelledby="faq-heading"
      className="wlr-bg-editorial-rules bg-background py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="faq-heading"
          className="text-center font-outfit text-3xl font-semibold text-foreground md:text-4xl"
        >
          Explore Architectural Solar FAQ
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-10">
          <nav aria-label="FAQ topics" className="min-w-0">
            <p className="font-work-sans text-sm font-medium text-muted-foreground">
              Jump to a topic
            </p>
            <ul className="mt-3 flex flex-wrap gap-2 md:flex-col md:items-start md:gap-1">
              {groups.map((group) => (
                <li key={group.id} className="md:w-full">
                  <Link
                    href={`#${group.id}`}
                    className="inline-flex items-center rounded-[var(--radius-sm)] px-3 py-2 font-work-sans text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:w-full md:justify-start"
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {groups.map((group, groupIndex) => (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-24"
                aria-labelledby={`${group.id}-heading`}
              >
                <h3
                  id={`${group.id}-heading`}
                  tabIndex={-1}
                  className="font-outfit text-lg font-semibold text-foreground"
                >
                  {group.label}
                </h3>
                <Accordion
                  type="single"
                  collapsible
                  defaultValue={groupIndex === 0 ? `${group.id}-0` : undefined}
                  className="mt-2"
                >
                  {group.items.map((item, itemIndex) => (
                    <AccordionItem
                      key={item.q}
                      value={`${group.id}-${itemIndex}`}
                      className="border-border"
                    >
                      <AccordionTrigger className="py-4 text-left font-work-sans font-medium text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-ring">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 font-work-sans text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
