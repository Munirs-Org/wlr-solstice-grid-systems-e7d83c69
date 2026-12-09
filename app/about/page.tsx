import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutSystemsBento from "../components/about-systems-bento";
import AboutEditorialBand from "../components/about-editorial-band";
import AboutCtaBand from "../components/about-cta-band";

export const metadata: Metadata = {
  title: "About Solstice Grid Systems: Solstice Grid Systems",
  description:
    "Discover about solstice grid systems with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutSystemsBento />
      <AboutEditorialBand />
      <AboutCtaBand />
    </>
  );
}
