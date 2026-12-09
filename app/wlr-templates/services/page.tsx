import type { Metadata } from "next";

import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesServiceBento from "../../components/wlr-templates-services-service-bento";
import WlrTemplatesServicesServiceFaq from "../../components/wlr-templates-services-service-faq";
import WlrTemplatesServicesConversionBand from "../../components/wlr-templates-services-conversion-band";

export const metadata: Metadata = {
  title: "Solstice Grid Systems: Wlr Templates/Services (HQ)",
  description:
    "Discover wlr templates/services with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Contact us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServicesPage() {
  return (
    <>
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesServiceBento />
      <WlrTemplatesServicesServiceFaq />
      <WlrTemplatesServicesConversionBand />
    </>
  );
}
