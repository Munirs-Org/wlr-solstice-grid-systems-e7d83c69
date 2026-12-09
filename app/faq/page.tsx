import type { Metadata } from "next";
import FaqHero from "../components/faq-hero";
import FaqSystemBento from "../components/faq-system-bento";
import FaqTopicAccordion from "../components/faq-topic-accordion";
import FaqLocalCoverage from "../components/faq-local-coverage";
import FaqAssessmentCta from "../components/faq-assessment-cta";

export const metadata: Metadata = {
  title: "Architectural Solar FAQ | Solstice Grid Systems HQ",
  description:
    "Discover architectural solar faq with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Contact us now.",
};

export default function FaqPage() {
  return (
    <>
      <FaqHero />
      <FaqSystemBento />
      <FaqTopicAccordion />
      <FaqLocalCoverage />
      <FaqAssessmentCta />
    </>
  );
}
