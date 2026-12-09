import { Sun, BatteryCharging, PlugZap, Building2 } from "lucide-react";

type SystemCard = {
  title: string;
  description: string;
  points: string[];
};

const solarPoints = [
  "Custom panel layouts designed around the roof.",
  "Low-profile mounting that respects the architecture.",
  "Production modeling based on your property's sun exposure.",
];

const batteryPoints = [
  "Lithium battery systems designed for the home.",
  "Backup power sized to essential circuits.",
  "Quiet, code-compliant installation indoors or out.",
];

const evPoints = [
  "Connect vehicle charging to your property's energy system.",
  "Load management that keeps panels and batteries balanced.",
];

const commercialPoints = [
  "Pair on-site solar generation with battery storage for commercial properties.",
  "Demand-charge reduction and resilience for business operations.",
];

function CardShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`min-w-0 rounded-[var(--radius-lg)] border border-[#dcd6ca] bg-[#f2efe8] p-6 md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[#b45309]/40 text-[#b45309]"
    >
      {children}
    </span>
  );
}

export default function WlrTemplatesServicesServiceBento() {
  const solar: SystemCard = {
    title: "Architectural Solar Arrays",
    description:
      "Custom panel layouts designed around the roof, not the other way around.",
    points: solarPoints,
  };
  const battery: SystemCard = {
    title: "Whole-Home Battery Storage",
    description: "Lithium battery systems designed for the home.",
    points: batteryPoints,
  };
  const ev: SystemCard = {
    title: "EV Microgrid Integration",
    description: "Connect vehicle charging to your property's energy system.",
    points: evPoints,
  };
  const commercial: SystemCard = {
    title: "Commercial Solar Plus Storage",
    description:
      "Pair on-site solar generation with battery storage for commercial properties.",
    points: commercialPoints,
  };

  return (
    <section
      id="systems-bento"
      aria-labelledby="systems-bento-heading"
      className="w-full bg-[#e8e3d9] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-work-sans text-xs font-medium uppercase tracking-widest text-[#b45309]">
            Energy Systems
          </p>
          <h2
            id="systems-bento-heading"
            className="mt-3 font-outfit text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl"
          >
            Explore Our Energy Systems
          </h2>
          <p className="mt-4 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
            Four system types, one integrated design process. Every project is
            planned around the property it serves.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Wide solar feature */}
          <CardShell className="lg:col-span-8">
            <IconBadge>
              <Sun className="h-5 w-5" strokeWidth={1.5} />
            </IconBadge>
            <h3 className="mt-5 font-outfit text-2xl font-semibold leading-tight text-[#1a1917]">
              {solar.title}
            </h3>
            <p className="mt-2 max-w-[65ch] font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
              {solar.description}
            </p>
            <ul className="mt-6 space-y-3">
              {solar.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-work-sans text-sm leading-relaxed text-[#1a1917]/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]"
                  />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          </CardShell>

          {/* Narrower battery card */}
          <CardShell className="lg:col-span-4">
            <IconBadge>
              <BatteryCharging className="h-5 w-5" strokeWidth={1.5} />
            </IconBadge>
            <h3 className="mt-5 font-outfit text-2xl font-semibold leading-tight text-[#1a1917]">
              {battery.title}
            </h3>
            <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
              {battery.description}
            </p>
            <ul className="mt-6 space-y-3">
              {battery.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-work-sans text-sm leading-relaxed text-[#1a1917]/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]"
                  />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          </CardShell>

          {/* Split icon-and-copy card: EV */}
          <CardShell className="lg:col-span-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <IconBadge>
                <PlugZap className="h-5 w-5" strokeWidth={1.5} />
              </IconBadge>
              <div className="min-w-0">
                <h3 className="font-outfit text-xl font-semibold leading-tight text-[#1a1917]">
                  {ev.title}
                </h3>
                <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
                  {ev.description}
                </p>
                <ul className="mt-4 space-y-3">
                  {ev.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-work-sans text-sm leading-relaxed text-[#1a1917]/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]"
                      />
                      <span className="min-w-0">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardShell>

          {/* Split icon-and-copy card: Commercial */}
          <CardShell className="lg:col-span-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <IconBadge>
                <Building2 className="h-5 w-5" strokeWidth={1.5} />
              </IconBadge>
              <div className="min-w-0">
                <h3 className="font-outfit text-xl font-semibold leading-tight text-[#1a1917]">
                  {commercial.title}
                </h3>
                <p className="mt-2 font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
                  {commercial.description}
                </p>
                <ul className="mt-4 space-y-3">
                  {commercial.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-work-sans text-sm leading-relaxed text-[#1a1917]/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]"
                      />
                      <span className="min-w-0">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardShell>
        </div>
      </div>
    </section>
  );
}
