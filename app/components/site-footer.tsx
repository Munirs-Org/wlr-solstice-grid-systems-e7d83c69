import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "../../site-config";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "All Services", href: "/services" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Service Areas",
    links: [
      { label: "All Service Areas", href: "/service-areas" },
      { label: "Austin, TX", href: "/contact?area=austin" },
      { label: "West Lake Hills", href: "/contact?area=west-lake-hills" },
      { label: "Round Rock", href: "/contact?area=round-rock" },
      { label: "Cedar Park", href: "/contact?area=cedar-park" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const serviceAreas = contact?.serviceAreas ?? [];

  return (
    <footer className="w-full border-t border-[#dcd6ca] bg-[#f2efe8]">
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-12">
          {/* Brand block */}
          <div className="min-w-0 lg:max-w-xs">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/assets/brand/logo.png"
                alt="Solstice Grid Systems"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">Solstice Grid Systems</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#1a1917]/70">
              Custom architectural solar roof arrays, whole-home battery
              storage, EV microgrid integration, and commercial
              solar-plus-storage systems designed for modern properties.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="min-w-0 lg:w-40"
            >
              <h2 className="text-sm font-semibold tracking-wide text-[#1a1917] uppercase">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#1a1917]/70 transition-colors hover:text-[#b45309]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact column, far right */}
          <div className="min-w-0 lg:w-56">
            <h2 className="text-sm font-semibold tracking-wide text-[#1a1917] uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1a1917]/70">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone}`}
                    className="whitespace-nowrap transition-colors hover:text-[#b45309]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="whitespace-nowrap transition-colors hover:text-[#b45309]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li className="min-w-0">{contact.address}</li>
              ) : null}
              {contact?.hours ? <li>{contact.hours}</li> : null}
              {serviceAreas.length > 0 ? (
                <li className="flex min-w-0 flex-wrap items-start gap-x-1.5 gap-y-1 pt-1">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                  />
                  <span className="min-w-0">
                    {serviceAreas.join(" · ")}
                  </span>
                </li>
              ) : null}
              {!contact?.phone && !contact?.email ? (
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#b45309]"
                  >
                    Send us a message
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#dcd6ca] pt-6">
          <p className="text-xs text-[#1a1917]/60">
            © 2026 Solstice Grid Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
