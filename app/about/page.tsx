import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Team } from "@/components/sections/Team";
import { StatsBand } from "@/components/sections/StatsBand";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Our story and mission: crafting technology that drives African growth while opening real opportunity for underserved communities.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="Who we are"
        title="Talent is everywhere. Opportunity is not."
        intro="We build cutting-edge technology for African businesses, and we reinvest that work into the communities the tech economy has left behind."
      />
      <AboutPreview />
      <StatsBand />
      <WhyChooseUs />
      <Team />
      <ContactCta
        title="Join us in changing what’s possible"
        intro="Whether you want to build a product or support our community mission, we’d love to talk."
      />
    </>
  );
}
