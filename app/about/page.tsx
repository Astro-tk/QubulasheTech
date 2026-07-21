import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { TrustBand } from "@/components/sections/TrustBand";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Training } from "@/components/sections/Training";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Qubulashe Tech Innovations is a technology company based in Dutywa, Eastern Cape, providing affordable technology solutions, internet services, and digital skills training.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="Who we are"
        title="A technology company rooted in Dutywa"
        intro="Our goal is to empower rural communities and small businesses with the tools and knowledge to grow in the digital economy."
      />
      <AboutPreview showCta={false} />
      <TrustBand />
      <WhyChooseUs />
      <Training />
      <ContactCta />
    </>
  );
}
