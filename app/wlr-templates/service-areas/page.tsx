import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceBento from "../../components/wlr-templates-service-areas-service-bento";
import WlrTemplatesServiceAreasLocalFaq from "../../components/wlr-templates-service-areas-local-faq";
import WlrTemplatesServiceAreasCtaBand from "../../components/wlr-templates-service-areas-cta-band";

export const metadata: Metadata = {
  title: "Wlr Templates/Service Areas: Solstice Grid Systems",
  description:
    "Discover wlr templates/service areas with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceBento />
      <WlrTemplatesServiceAreasLocalFaq />
      <WlrTemplatesServiceAreasCtaBand />
    </>
  );
}
