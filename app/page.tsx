import HomeAssessmentCta from "./components/home-assessment-cta";
import HomeHero from "./components/home-hero";
import HomePropertyPriorities from "./components/home-property-priorities";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomeSystemBento from "./components/home-system-bento";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeSystemBento />
      <HomePropertyPriorities />
      <HomeServiceAreaBand />
      <HomeAssessmentCta />
    </>
  );
}
