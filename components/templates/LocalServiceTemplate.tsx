import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, MapPin, ArrowRight, CheckCircle2, Zap } from "lucide-react";

export interface LocalServiceData {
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
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value?: string; label?: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string };
  parentArea?: { label?: string; href?: string };
  content?: Record<string, any>;
}

function safeImgSrc(src?: string): string | null {
  if (!src || typeof src !== "string") return null;
  if (src.includes("/api/sites/") || src.includes("localhost")) return null;
  return src;
}

function Kpi({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l-2 border-[var(--primary)] pl-4">
      <div className="font-[Outfit] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-[var(--muted-foreground)]">{label}</div>
    </div>
  );
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const process = (data.process ?? content.process ?? {}) as { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = data.cta ?? content.cta ?? {};

  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = data.parentService ?? null;
  const parentArea = data.parentArea ?? null;
  const tags = Array.isArray(data.tags) ? data.tags : [];

  // Backward-compatible synthesis for older drafts
  const resolvedSections: NonNullable<LocalServiceData["sections"]> = [...(sections as NonNullable<LocalServiceData["sections"]>)];
  if (resolvedSections.length === 0) {
    if (overview.length > 0) {
      resolvedSections.push({ heading: "Overview", paragraphs: overview });
    }
    if (features.length > 0) {
      resolvedSections.push({
        heading: "System Capabilities",
        bullets: features.map((f) => `${f.title ?? ""}${f.description ? ` — ${f.description}` : ""}`),
      });
    }
    const steps = Array.isArray(process.steps) ? process.steps : [];
    if (steps.length > 0) {
      resolvedSections.push({
        heading: "Installation Approach",
        bullets: steps.map((s) => `Step ${s.stepNumber ?? ""}: ${s.title ?? ""} — ${s.description ?? ""}`),
      });
    }
  }

  const heroHeadline = hero.headline ?? data.title ?? "Architectural Solar & Storage";
  const heroSub = hero.subheadline ?? "";
  const heroImage = safeImgSrc(data.featuredImageUrl);

  const title = data.title ?? heroHeadline;
  const quickCtaHref = hero.ctaLink && hero.ctaLink.length > 0 ? hero.ctaLink : "/contact";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Asymmetric editorial-split hero */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-12 md:grid-cols-[1.15fr_0.85fr] md:items-center lg:pb-20 lg:pt-16">
          <div>
            {parentService?.label ? (
              <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <Link href={parentService.href ?? "/local-services"} className="hover:underline">
                  {parentService.label}
                </Link>
              </p>
            ) : (
              <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Solstice Grid Systems
              </p>
            )}
            <h1 className="font-[Outfit] text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              {heroHeadline}
            </h1>
            {heroSub ? (
              <p className="mt-5 max-w-xl font-[Work_Sans] text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                {heroSub}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={quickCtaHref}
                data-open-quote={title}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90"
              >
                {hero.ctaText ?? "Request a Site Assessment"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {parentArea?.label ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--muted-foreground)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  <Link href={parentArea.href ?? "#"} className="hover:underline">{parentArea.label}</Link>
                </span>
              ) : null}
            </div>
          </div>

          {/* Featured media / KPI proof frame */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3 shadow-sm">
            {heroImage ? (
              <img
                src={heroImage}
                alt={`${title} — architectural solar installation by Solstice Grid Systems`}
                loading="eager"
                decoding="sync"
                className="h-56 w-full rounded-xl object-cover sm:h-72 lg:h-80"
              />
            ) : (
              <div className="flex h-56 w-full items-center justify-center rounded-xl bg-[var(--surface)] sm:h-72 lg:h-80">
                <BatteryCharging className="h-12 w-12 text-[var(--primary)]" aria-hidden="true" />
              </div>
            )}
            <div className="mt-4 grid grid-cols-2 gap-4 px-2 pb-1 sm:grid-cols-3">
              <Kpi value="25 yr" label="Array warranty" />
              <Kpi value="NABCEP" label="Certified install" />
              <Kpi value="Austin" label="Home market" />
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry / highlights strip */}
      {tags.length > 0 || availableServices.length > 0 ? (
        <div className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
            <span className="flex items-center gap-1.5 text-[var(--primary)]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Field notes
            </span>
            {tags.slice(0, 5).map((t, i) => (
              <span key={`tag-${i}`}>{t}</span>
            ))}
            {availableServices.slice(0, 4).map((s, i) =>
              s?.label ? (
                <Link key={`svc-${i}`} href={s.href ?? "#"} className="hover:text-[var(--foreground)] hover:underline">
                  {s.label}
                </Link>
              ) : null
            )}
          </div>
        </div>
      ) : null}

      {/* Deep long-form sections: sticky left-rail headings */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[220px_1fr]">
          <aside className="hidden md:block">
            <nav aria-label="On this page" className="sticky top-10 space-y-3 border-l border-[var(--border)] pl-4 text-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">On this page</p>
              {resolvedSections.map((s, i) => (
                <a
                  key={`toc-${i}`}
                  href={`#section-${i}`}
                  className="block text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
                >
                  {s.heading ?? ""}
                </a>
              ))}
              {faqs.length > 0 ? (
                <a href="#faq" className="block text-[var(--muted-foreground)] transition hover:text-[var(--primary)]">
                  Frequently Asked Questions
                </a>
              ) : null}
            </nav>
          </aside>

          <article className="max-w-3xl space-y-16">
            {resolvedSections.map((section, i) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              return (
                <section key={`section-${i}`} id={section.id ?? `section-${i}`} className="scroll-mt-24">
                  {section.eyebrow ? (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">{section.eyebrow}</p>
                  ) : null}
                  <h2 className="font-[Outfit] text-2xl font-semibold tracking-tight sm:text-3xl">{section.heading ?? ""}</h2>
                  <div className="mt-4 space-y-4">
                    {paragraphs.map((p, pi) => (
                      <p key={`p-${i}-${pi}`} className="font-[Work_Sans] text-base leading-relaxed text-[var(--muted-foreground)]">
                        {p}
                      </p>
                    ))}
                  </div>

                  {bullets.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {bullets.map((b, bi) => (
                        <li key={`b-${i}-${bi}`} className="flex gap-3 text-[var(--foreground)]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span className="font-[Work_Sans] text-[15px] leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {stats.length > 0 ? (
                    <div className="mt-7 grid gap-5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 sm:grid-cols-3">
                      {stats.map((st, si) => (
                        <Kpi key={`st-${i}-${si}`} value={st.value ?? ""} label={st.label ?? ""} />
                      ))}
                    </div>
                  ) : null}

                  {tableHeaders.length > 0 || tableRows.length > 0 ? (
                    <div className="mt-7 overflow-x-auto rounded-xl border border-[var(--border)]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        {tableHeaders.length > 0 ? (
                          <thead>
                            <tr className="bg-[var(--surface-alt)]">
                              {tableHeaders.map((h, hi) => (
                                <th key={`th-${i}-${hi}`} className="border-b border-[var(--border)] px-4 py-3 font-semibold text-[var(--foreground)]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                        ) : null}
                        <tbody>
                          {tableRows.map((row, ri) => (
                            <tr key={`tr-${i}-${ri}`} className={ri % 2 === 1 ? "bg-[var(--surface-alt)]/60" : ""}>
                              {row.map((cell, ci) => (
                                <td key={`td-${i}-${ri}-${ci}`} className="border-b border-[var(--border)] px-4 py-3 font-[Work_Sans] text-[var(--muted-foreground)]">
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

            {/* FAQ accordion */}
            {faqs.length > 0 ? (
              <section id="faq" className="scroll-mt-24">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">Answers</p>
                <h2 className="font-[Outfit] text-2xl font-semibold tracking-tight sm:text-3xl">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                  {faqs.map((f, fi) => (
                    <details key={`faq-${fi}`} className="group px-5 py-4">
                      <summary className="cursor-pointer list-none font-[Outfit] text-base font-semibold text-[var(--foreground)] marker:hidden">
                        <span className="flex items-center justify-between gap-4">
                          {f.question ?? ""}
                          <span className="text-[var(--primary)] transition group-open:rotate-45" aria-hidden="true">+</span>
                        </span>
                      </summary>
                      <p className="mt-3 font-[Work_Sans] text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                        {f.answer ?? ""}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </article>
        </div>
      </div>

      {/* Contextual links */}
      {relatedLinks.length > 0 ? (
        <div className="border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-6xl px-5 py-10">
            <h2 className="font-[Outfit] text-xl font-semibold tracking-tight">Related local services</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {relatedLinks.map((r, i) =>
                r?.label ? (
                  <li key={`rel-${i}`}>
                    <Link
                      href={r.href ?? "/local-services"}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    >
                      {r.label}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ) : null
              )}
            </ul>
          </div>
        </div>
      ) : null}

      {/* Related feed band */}
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="font-[Outfit] text-2xl font-semibold tracking-tight">Related Local Services</h2>
          <div className="mt-6">
            <DynamicPostFeed
              postTypeSlug="local-services"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </div>

      {/* High-contrast closing CTA band */}
      <div className="wlr-bg-editorial-rules bg-[#1a1917] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between lg:py-16">
          <div className="max-w-2xl">
            <h2 className="font-[Outfit] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {cta.headline ?? `Ready to design your ${title.toLowerCase()} system?`}
            </h2>
            <p className="mt-3 font-[Work_Sans] text-base leading-relaxed text-neutral-200">
              {cta.description ?? "Talk with a Solstice Grid Systems engineer about roof geometry, battery sizing, and interconnection for your property."}
            </p>
          </div>
          <Link
            href={cta.buttonLink && cta.buttonLink.length > 0 ? cta.buttonLink : "/contact"}
            data-open-quote={title}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90"
          >
            {cta.buttonText ?? "Book a Solar Consultation"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LocalServiceTemplate;
