import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactServiceBento from "../components/contact-service-bento";
import ContactAssessmentForm from "../components/contact-assessment-form";
import ContactCta from "../components/contact-cta";

export const metadata: Metadata = {
  title: "Contact Solstice Grid Systems by Solstice - Center",
  description:
    "Discover contact solstice grid systems with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactServiceBento />
      <ContactAssessmentForm />
      <ContactCta />
    </>
  );
}
