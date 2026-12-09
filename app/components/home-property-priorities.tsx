export default function HomePropertyPriorities() {
  const rows = [
    {
      term: "Homeowners",
      description:
        "Consider the roofline, backup priorities, and where you charge your vehicle.",
    },
    {
      term: "Custom home builders",
      description:
        "Plan array placement and equipment space alongside the building design.",
    },
    {
      term: "Commercial property owners",
      description:
        "Consider available roof space, equipment placement, and the building's energy profile.",
    },
  ];

  return (
    <section
      id="property-priorities"
      aria-labelledby="property-priorities-heading"
      className="wlr-bg-editorial-rules bg-background py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-primary">
              Planning Priorities
            </p>
            <h2
              id="property-priorities-heading"
              className="mt-3 font-outfit text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
            >
              What Should Your System Support?
            </h2>
          </div>

          <dl className="border-t border-border">
            {rows.map((row) => (
              <div
                key={row.term}
                className="grid grid-cols-1 gap-2 border-b border-border py-6 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-10"
              >
                <dt className="flex items-start gap-3 font-work-sans text-base font-medium text-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  {row.term}
                </dt>
                <dd className="font-work-sans text-base font-normal leading-relaxed text-foreground/70">
                  {row.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
