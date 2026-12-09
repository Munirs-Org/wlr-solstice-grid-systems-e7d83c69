import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesServiceBento from "../components/services-service-bento";
import ServicesEditorialBand from "../components/services-editorial-band";
import ServicesFaqAccordion from "../components/services-faq-accordion";
import ServicesCtaBand from "../components/services-cta-band";

export const metadata: Metadata = {
  title: "Solstice | Architectural Solar Services (Overview)",
  description:
    "Discover architectural solar services with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesServiceBento />
      <ServicesEditorialBand />
      <ServicesFaqAccordion />
      <ServicesCtaBand />
    </>
  );
}
