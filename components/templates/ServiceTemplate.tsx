import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, Zap, Building2, ArrowRight, Check } from "lucide-react";

export interface ServiceSectionStat {
  value: string;
  label: string;
}

export interface ServiceSectionTable {
  headers?: string[];
  rows?: string[][];
}

export interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: ServiceSectionStat[];
  table?: ServiceSectionTable;
  layoutHint?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCta {
  headline?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export interface ServiceHero {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface ServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: ServiceHero;
  sections?: ServiceSection[];
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: ServiceFaq[];
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: string[];
  parentService?: { title?: string; slug?: string } | string;
  parentArea?: { title?: string; slug?: string } | string;
  cta?: ServiceCta;
  content?: Record<string, unknown>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function parentTitle(parent: ServiceData["parentService"] | ServiceData["parentArea"]): string | null {
  if (!parent) return null;
  if (typeof parent === "string") return parent;
  return parent.title ?? null;
}

function parentHref(parent: ServiceData["parentService"] | ServiceData["parentArea"]): string | null {
  if (!parent) return null;
  if (typeof parent === "string") return null;
  return parent.slug ? `/services/${parent.slug}` : null;
}

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero: ServiceHero = data.hero ?? content.hero ?? {};
  const rawSections: ServiceSection[] = Array.isArray(data.sections) && data.sections.length > 0
    ? data.sections
    : (Array.isArray(content.sections) ? content.sections : []);
  const overview: string[] = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features: Array<{ title?: string; description?: string }> = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const processSteps: Array<{ stepNumber?: number; title?: string; description?: string }> = Array.isArray(content.process?.steps) ? content.process.steps : [];
  const faqs: ServiceFaq[] = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta: ServiceCta = data.cta ?? content.cta ?? {};

  const sections: ServiceSection[] = rawSections.length > 0
    ? rawSections
    : [
        ...(overview.length > 0
          ? [{
              id: "overview",
              eyebrow: "Overview",
              heading: (data.seoMetadata?.firstH2 as string) || `Understanding ${data.title ?? "This Service"}`,
              paragraphs: overview,
            } as ServiceSection]
          : []),
        ...(features.length > 0
          ? [{
              id: "capabilities",
              eyebrow: "Capabilities",
              heading: "What This System Delivers",
              bullets: features.map((f: { title?: string; description?: string }) => [f.title, f.description].filter(Boolean).join(" — ")),
            } as ServiceSection]
          : []),
        ...(processSteps.length > 0
          ? [{
              id: "process",
              eyebrow: "Process",
              heading: "From Site Survey To Energized System",
              bullets: processSteps.map((s: { stepNumber?: number; title?: string; description?: string }) =>
                `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`.trim()
              ),
            } as ServiceSection]
          : []),
      ];

  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices: string[] = Array.isArray(data.availableServices) ? data.availableServices : [];
  const featuredImage = safeImage(data.featuredImageUrl);
  const heroHeadline: string = hero.headline || data.title || "Service";
  const heroSub: string = hero.subheadline || "";
  const heroCtaText: string = hero.ctaText || "Request a Site Assessment";
  const heroCtaLink: string = hero.ctaLink || "/contact";
  const ctaHeadline: string = cta.headline || `Plan Your ${data.title ?? "System"} With Solstice Grid Systems`;
  const ctaDescription: string = cta.description || "Speak with our design team about load profiles, roof geometry, and storage sizing — we'll model your options before any hardware is specified.";
  const ctaButtonText: string = cta.buttonText || "Request a Consultation";
  const ctaButtonLink: string = cta.buttonLink || "/contact";

  const railStats: Array<{ value: string; label: string }> = [];
  for (const s of sections) {
    if (Array.isArray(s.stats)) {
      for (const st of s.stats) railStats.push(st);
    }
    if (railStats.length >= 4) break;
  }

  const quickLinks = sections
    .map((s: ServiceSection, i: number) => ({ id: s.id || `section-${i}`, heading: s.heading }))
    .filter((s: { id: string; heading: string }) => Boolean(s.heading));

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Dossier header */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-3 py-1 rounded-full font-semibold">
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              Solstice Grid Systems
            </span>
            {data.category ? <span>Service Dossier — {data.category}</span> : <span>Service Dossier</span>}
          </div>
          <h1 className="mt-6 font-[Outfit] text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight max-w-4xl">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-5 font-[Work_Sans] text-lg text-[var(--muted-foreground)] max-w-2xl leading-relaxed">
              {heroSub}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={heroCtaLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              {heroCtaText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 rounded-md font-semibold text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
            >
              Talk to a Design Engineer
            </Link>
          </div>
          {tags.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-2">
              {tags.map((t: string, i: number) => (
                <li key={i} className="text-xs border border-[var(--border)] rounded-full px-3 py-1 text-[var(--muted-foreground)]">
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* Full-bleed showcase media frame */}
      {featuredImage ? (
        <section className="w-full">
          <div className="max-w-7xl mx-auto px-6 -mt-0 pt-10 pb-4">
            <div className="rounded-xl overflow-hidden border border-[var(--border)] shadow-sm">
              <img
                src={featuredImage}
                alt={`${heroHeadline} — architectural solar and storage installation by Solstice Grid Systems`}
                loading="eager"
                decoding="sync"
                className="w-full h-[320px] md:h-[480px] object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Dossier body: sticky rail + editorial chapters */}
      <div className="max-w-7xl mx-auto px-6 w-full py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sticky quick-reference rail */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 border border-[var(--border)] rounded-xl bg-[var(--surface-alt)] p-6">
            <h2 className="font-[Outfit] text-lg font-semibold">Quick Reference</h2>
            {quickLinks.length > 0 ? (
              <nav aria-label="Section index" className="mt-4">
                <ul className="space-y-2 text-sm">
                  {quickLinks.map((s: { id: string; heading: string }, i: number) => (
                    <li key={i}>
                      <a
                        href={`#${s.id}`}
                        className="flex items-start gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                      >
                        <span className="font-mono text-xs mt-0.5 text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                        <span>{s.heading}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {railStats.length > 0 ? (
              <dl className="mt-6 pt-6 border-t border-[var(--border)] grid grid-cols-2 gap-4">
                {railStats.slice(0, 4).map((st: { value: string; label: string }, i: number) => (
                  <div key={i}>
                    <dt className="text-xs text-[var(--muted-foreground)]">{st.label}</dt>
                    <dd className="font-[Outfit] text-xl font-semibold text-[var(--foreground)]">{st.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {availableServices.length > 0 ? (
              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <h3 className="text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Also Available</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {availableServices.map((s: string, i: number) => (
                    <li key={i} className="flex items-center gap-2 text-[var(--foreground)]">
                      <Check className="w-4 h-4 text-[var(--primary)]" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {(parentTitle(data.parentService) || parentTitle(data.parentArea)) ? (
              <div className="mt-6 pt-6 border-t border-[var(--border)] text-sm space-y-2">
                {parentTitle(data.parentService) ? (
                  <p className="text-[var(--muted-foreground)]">
                    Part of{" "}
                    {parentHref(data.parentService) ? (
                      <Link href={parentHref(data.parentService) as string} className="text-[var(--primary)] font-medium hover:underline">
                        {parentTitle(data.parentService)}
                      </Link>
                    ) : (
                      <span className="text-[var(--foreground)] font-medium">{parentTitle(data.parentService)}</span>
                    )}
                  </p>
                ) : null}
                {parentTitle(data.parentArea) ? (
                  <p className="text-[var(--muted-foreground)]">
                    Region: <span className="text-[var(--foreground)] font-medium">{parentTitle(data.parentArea)}</span>
                  </p>
                ) : null}
              </div>
            ) : null}

            <Link
              href="/contact"
              data-open-quote={data.title}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-5 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              Get a Load Profile Review
            </Link>
          </div>
        </aside>

        {/* Editorial chapters */}
        <div className="lg:col-span-8">
          {sections.map((section: ServiceSection, idx: number) => {
            const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
            const stats: Array<{ value: string; label: string }> = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders: string[] = Array.isArray(section.table?.headers) ? (section.table?.headers as string[]) : [];
            const tableRows: string[][] = Array.isArray(section.table?.rows) ? (section.table?.rows as string[][]) : [];
            const sectionId = section.id || `section-${idx}`;
            const alt = idx % 2 === 1;

            return (
              <section
                key={sectionId}
                id={sectionId}
                className={`scroll-mt-24 rounded-xl border border-[var(--border)] p-8 md:p-10 mb-8 ${alt ? "bg-[var(--surface-alt)]" : "bg-[var(--background)]"}`}
              >
                {section.eyebrow ? (
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--primary)] font-semibold">{section.eyebrow}</p>
                ) : null}
                <h2 className="mt-3 font-[Outfit] text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                  {section.heading}
                </h2>

                {paragraphs.length > 0 ? (
                  <div className="mt-5 space-y-4 font-[Work_Sans] text-[var(--muted-foreground)] leading-relaxed">
                    {paragraphs.map((p: string, i: number) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                ) : null}

                {stats.length > 0 ? (
                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {stats.map((stat: { value: string; label: string }, i: number) => (
                      <div key={i} className="border border-[var(--border)] rounded-lg p-4 bg-[var(--background)]">
                        <dd className="font-[Outfit] text-2xl font-semibold text-[var(--primary)]">{stat.value}</dd>
                        <dt className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</dt>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {bullets.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {bullets.map((b: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--foreground)]">
                        <Check className="w-4 h-4 mt-1 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                        <span className="font-[Work_Sans] text-[var(--muted-foreground)]">{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {tableHeaders.length > 0 && tableRows.length > 0 ? (
                  <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="w-full text-sm min-w-[480px]">
                      <thead>
                        <tr className="bg-[var(--surface-alt)] text-left">
                          {tableHeaders.map((h: string, i: number) => (
                            <th key={i} className="px-4 py-3 font-semibold text-[var(--foreground)] border-b border-[var(--border)]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableRows.map((row: string[], ri: number) => (
                          <tr key={ri} className={ri % 2 === 1 ? "bg-[var(--surface-alt)]/60" : ""}>
                            {row.map((cell: string, ci: number) => (
                              <td key={ci} className="px-4 py-3 text-[var(--muted-foreground)] border-b border-[var(--border)] last:border-b-0">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </div>

      {/* Related links band */}
      {relatedLinks.length > 0 ? (
        <section className="wlr-bg-editorial-rules border-y border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <h2 className="font-[Outfit] text-xl font-semibold">Further Reading</h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLinks.map((l: { label?: string; href?: string }, i: number) => (
                <li key={i}>
                  <Link
                    href={l.href || "/services"}
                    className="flex items-center justify-between gap-3 border border-[var(--border)] rounded-lg px-4 py-3 bg-[var(--background)] text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                  >
                    <span>{l.label || "Related service"}</span>
                    <ArrowRight className="w-4 h-4 text-[var(--primary)] shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Related services feed */}
      <section className="max-w-7xl mx-auto px-6 w-full py-12">
        <h2 className="font-[Outfit] text-2xl md:text-3xl font-semibold tracking-tight">Related Services</h2>
        <p className="mt-2 font-[Work_Sans] text-[var(--muted-foreground)] max-w-2xl">
          Pair generation with storage, charging, and commercial controls — most Solstice projects combine at least two of these systems.
        </p>
        <div className="mt-8">
          <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags }} limit={3} />
        </div>
      </section>

      {/* FAQ accordion */}
      {faqs.length > 0 ? (
        <section className="border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="max-w-4xl mx-auto px-6 py-14">
            <h2 className="font-[Outfit] text-2xl md:text-3xl font-semibold tracking-text tracking-tight text-[var(--foreground)]">
              Buyer Questions, Answered
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl bg-[var(--background)]">
              {faqs.map((f: ServiceFaq, i: number) => (
                <details key={i} className="group px-6 py-4">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer font-[Outfit] font-medium text-[var(--foreground)] list-none">
                    <span>{f.question}</span>
                    <span className="text-[var(--primary)] group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 font-[Work_Sans] text-[var(--muted-foreground)] leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing conversion band */}
      <section className="bg-[#1a1917] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row lg:items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 text-amber-400 text-xs uppercase tracking-[0.18em] font-semibold">
              <BatteryCharging className="w-4 h-4" aria-hidden="true" />
              <Zap className="w-4 h-4" aria-hidden="true" />
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Solstice Grid Systems</span>
            </div>
            <h2 className="mt-4 font-[Outfit] text-3xl md:text-4xl font-semibold tracking-tight text-white">
              {ctaHeadline}
            </h2>
            <p className="mt-4 font-[Work_Sans] text-neutral-200 max-w-2xl leading-relaxed">
              {ctaDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href={ctaButtonLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 bg-[var(--primary)] text-[var(--primary-foreground)] px-7 py-4 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              {ctaButtonText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-neutral-600 text-white px-7 py-4 rounded-md font-semibold hover:bg-neutral-800 transition-colors"
            >
              Book a Site Walkthrough
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
