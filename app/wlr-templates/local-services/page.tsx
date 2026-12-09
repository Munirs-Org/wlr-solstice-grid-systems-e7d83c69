import type { Metadata } from "next";

import WlrTemplatesLocalServicesAssessmentCta from "../../components/wlr-templates-local-services-assessment-cta";
import WlrTemplatesLocalServicesCoverageBand from "../../components/wlr-templates-local-services-coverage-band";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceBento from "../../components/wlr-templates-local-services-service-bento";

export const metadata: Metadata = {
  title: "Solstice | Wlr Templates/Local Services (Overview)",
  description:
    "Discover wlr templates/local services with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceBento />
      <WlrTemplatesLocalServicesCoverageBand />
      <WlrTemplatesLocalServicesAssessmentCta />
    </>
  );
}
