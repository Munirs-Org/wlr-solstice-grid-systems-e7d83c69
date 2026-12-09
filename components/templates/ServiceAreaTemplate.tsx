import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, Car, Building2, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";

export interface ServiceAreaData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: Array<{
    id?: string;
    eyebrow?: string;
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value: string; label: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string };
  parentArea?: { label?: string; href?: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  content?: Record<string, any>;
}

function safeImage(url?: string): string | null {
  if (!url) return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = data.cta ?? content.cta ?? {};

  const processSteps = Array.isArray((data.process ?? content.process)?.steps)
    ? ((data.process ?? content.process) as { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> }).steps ?? []
    : [];

  const resolvedSections: NonNullable<ServiceAreaData["sections"]> =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [
                {
                  heading: `Designing Architectural Solar for ${data.title ?? "Your Area"}`,
                  paragraphs: overview,
                },
              ]
            : []),
          ...(features.length > 0
            ? [
                {
                  heading: "Systems We Deliver Here",
                  bullets: features.map((f) => `${f.title ?? ""}${f.description ? ` — ${f.description}` : ""}`),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  heading: "From Site Survey to Interconnection",
                  bullets: processSteps.map(
                    (s) => `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`
                  ),
                },
              ]
            : []),
        ];

  const heroHeadline = hero.headline ?? `Architectural Solar in ${data.title ?? "Central Texas"}`;
  const heroSub = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText ?? "Request a Site Assessment";
  const heroCtaLink = hero.ctaLink ?? "/contact";
  const ctaHeadline = cta.headline ?? "Ready to put your roof to work?";
  const ctaDescription = cta.description ?? "";
  const ctaButtonText = cta.buttonText ?? "Schedule Your Consultation";
  const ctaButtonLink = cta.buttonLink ?? "/contact";
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const heroImage = safeImage(data.featuredImageUrl);

  const capabilityCards = [
    { icon: Sun, title: "Architectural Solar Arrays", body: "Low-profile, flush-mounted and in-roof module layouts engineered to follow the roof plane — no bolt-on clutter." },
    { icon: BatteryCharging, title: "Whole-Home Battery Storage", body: "Lithium iron phosphate systems sized for outage resilience, time-of-use arbitrage, and full solar self-consumption." },
    { icon: Car, title: "EV Microgrid Integration", body: "Level 2 and bidirectional-ready charging tied into your storage stack so your vehicle and home share one energy plan." },
    { icon: Building2, title: "Commercial Solar + Storage", body: "Demand-charge reduction and backup power for offices, retail, and light industrial properties across the region." },
  ];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HERO */}
      <section
        className="wlr-bg-editorial-rules relative w-full border-b border-[var(--border)]"
        style={{ minHeight: "100svh" }}
      >
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-12 gap-10 items-center" style={{ minHeight: "100svh", paddingTop: "6rem", paddingBottom: "3rem" }}>
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Service Area — {data.title ?? "Central Texas"}
            </p>
            <h1 className="mt-6 font-[Outfit] text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight max-w-3xl">
              {heroHeadline}
            </h1>
            {heroSub ? (
              <p className="mt-5 text-lg text-[var(--muted-foreground)] max-w-xl leading-relaxed">{heroSub}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink || "/contact"}
                className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                {heroCtaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-medium text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
              >
                Get a Quick Estimate
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-lg border-t border-[var(--border)] pt-6">
              {[
                { value: "12+ yrs", label: "Design-build experience" },
                { value: "25 yr", label: "Module performance warranty" },
                { value: "48 hr", label: "Proposal turnaround" },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-[Outfit] text-xl font-semibold">{s.value}</dd>
                  <dd className="text-xs text-[var(--muted-foreground)] mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            {heroImage ? (
              <img
                src={heroImage}
                alt={`Architectural solar roof array installed by Solstice Grid Systems in ${data.title ?? "Central Texas"}`}
                loading="eager"
                decoding="sync"
                className="w-full aspect-[4/5] object-cover border border-[var(--border)]"
              />
            ) : (
              <div className="w-full aspect-[4/5] bg-[var(--surface-alt)] border border-[var(--border)] p-8 flex flex-col justify-between">
                <Sun className="h-10 w-10 text-[var(--primary)]" aria-hidden="true" />
                <div>
                  <p className="font-[Outfit] text-2xl font-semibold leading-snug">
                    Roof planes, not panels.
                  </p>
                  <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                    Every Solstice array is drawn against your architecture first — module lines follow ridges, valleys, and fascia so the system reads as part of the building.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CAPABILITY BENTO */}
      <section className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">What we install in {data.title ?? "this area"}</p>
          <h2 className="mt-3 font-[Outfit] text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl">
            Four system types, one integrated energy design
          </h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)]">
            {capabilityCards.map((card) => (
              <article key={card.title} className="bg-[var(--background)] p-6 flex flex-col">
                <card.icon className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <h3 className="mt-4 font-[Outfit] text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LONG-FORM SECTIONS */}
      {resolvedSections.length > 0 ? (
        <section className="wlr-bg-editorial-rules w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-3xl px-6 py-16 space-y-16">
            {resolvedSections.map((section, idx) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              return (
                <article key={section.id ?? idx} id={section.id}>
                  {section.eyebrow ? (
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">{section.eyebrow}</p>
                  ) : null}
                  <h2 className="mt-2 font-[Outfit] text-2xl sm:text-3xl font-semibold tracking-tight">{section.heading}</h2>
                  {paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-[var(--muted-foreground)] leading-relaxed">{p}</p>
                  ))}
                  {stats.length > 0 ? (
                    <dl className="mt-8 grid sm:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)]">
                      {stats.map((s, i) => (
                        <div key={i} className="bg-[var(--surface-alt)] p-5">
                          <dt className="text-xs text-[var(--muted-foreground)]">{s.label}</dt>
                          <dd className="mt-1 font-[Outfit] text-2xl font-semibold text-[var(--primary)]">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {bullets.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {bullets.map((b, i) => (
                        <li key={i} className="flex gap-3 text-[var(--muted-foreground)] leading-relaxed">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--primary)] mt-0.5" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-8 overflow-x-auto border border-[var(--border)]">
                      <table className="w-full text-sm min-w-[480px]">
                        <thead>
                          <tr className="bg-[var(--surface-alt)] text-left">
                            {tableHeaders.map((h, i) => (
                              <th key={i} className="px-4 py-3 font-semibold text-[var(--foreground)] border-b border-[var(--border)]">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row, i) => (
                            <tr key={i} className="border-b border-[var(--border)] last:border-b-0">
                              {row.map((cell, j) => (
                                <td key={j} className="px-4 py-3 text-[var(--muted-foreground)]">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* CONTEXTUAL LINKS */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || data.parentService || data.parentArea) ? (
        <section className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-3 gap-10">
            {data.parentService || data.parentArea ? (
              <div>
                <h2 className="font-[Outfit] text-lg font-semibold">Part of</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {data.parentService ? (
                    <li><Link className="text-[var(--primary)] hover:underline" href={data.parentService.href ?? "#"}>{data.parentService.label}</Link></li>
                  ) : null}
                  {data.parentArea ? (
                    <li><Link className="text-[var(--primary)] hover:underline" href={data.parentArea.href ?? "#"}>{data.parentArea.label}</Link></li>
                  ) : null}
                </ul>
              </div>
            ) : null}
            {availableServices.length > 0 ? (
              <div>
                <h2 className="font-[Outfit] text-lg font-semibold">Available here</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {availableServices.map((s, i) => (
                    <li key={i}><Link className="text-[var(--primary)] hover:underline" href={s.href ?? "#"}>{s.label}</Link></li>
                  ))}
                </ul>
              </div>
            ) : null}
            {relatedLinks.length > 0 ? (
              <div>
                <h2 className="font-[Outfit] text-lg font-semibold">Nearby pages</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedLinks.map((l, i) => (
                    <li key={i}><Link className="text-[var(--primary)] hover:underline" href={l.href ?? "#"}>{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="font-[Outfit] text-3xl font-semibold tracking-tight">Questions from {data.title ?? "local"} homeowners</h2>
            <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group py-4">
                  <summary className="flex items-center justify-between cursor-pointer font-medium text-[var(--foreground)] list-none">
                    <span>{faq.question}</span>
                    <span className="text-[var(--primary)] group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* RELATED SERVICE AREAS */}
      <section className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="font-[Outfit] text-2xl font-semibold tracking-tight">Related Service Areas</h2>
          <div className="mt-6">
            <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="w-full bg-[#1a1917] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-[Outfit] text-3xl font-semibold tracking-tight text-white">{ctaHeadline}</h2>
            {ctaDescription ? <p className="mt-3 text-neutral-200 leading-relaxed">{ctaDescription}</p> : null}
          </div>
          <Link
            href={ctaButtonLink || "/contact"}
            data-open-quote={data.title}
            className="inline-flex shrink-0 items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-7 py-3.5 font-medium hover:opacity-90 transition-opacity"
          >
            {ctaButtonText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
