import BlogHero from "../components/blog-hero";
import BlogSolarEditorialBento from "../components/blog-solar-editorial-bento";
import BlogAssessmentCta from "../components/blog-assessment-cta";

export const metadata = {
  title: "Architectural Solar Blog: Solstice Grid Systems HQ",
  description:
    "Discover architectural solar blog with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogSolarEditorialBento />
      <BlogAssessmentCta />
    </>
  );
}
