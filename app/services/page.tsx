import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { StatsBand } from "@/components/sections/StatsBand";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI solutions, custom software, database development, cybersecurity, and networking, engineered for growth across African markets.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="What we do"
        title="Full-stack technology, built for growth"
        intro="From intelligent AI to secure infrastructure, we deliver the capabilities a modern African business needs to compete and scale."
      />
      <ServicesGrid detailed showHeading={false} showCta={false} />
      <Process />
      <StatsBand />
      <ContactCta
        title="Not sure where to start?"
        intro="Book a free discovery call and we’ll help you map the highest-impact next step for your business."
      />
    </>
  );
}
