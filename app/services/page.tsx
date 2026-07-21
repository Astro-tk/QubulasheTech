import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Training } from "@/components/sections/Training";
import { Process } from "@/components/sections/Process";
import { TrustBand } from "@/components/sections/TrustBand";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Computer and laptop repairs, 4G and 5G routers, WiFi installation, POS setup, website design, digital skills training, and technology procurement in Dutywa, Eastern Cape.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="What we do"
        title="Technology services for homes, businesses, and schools"
        intro="Repairs, internet, business systems, training, and equipment supply, all handled by one local team in Dutywa."
      />
      <ServicesGrid detailed showHeading={false} showCta={false} />
      <Training />
      <Process />
      <TrustBand />
      <ContactCta
        title="Not sure what you need?"
        intro="Describe the problem on WhatsApp and we will tell you what it takes to sort it out."
      />
    </>
  );
}
