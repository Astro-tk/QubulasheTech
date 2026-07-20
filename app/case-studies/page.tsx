import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real outcomes from our work in fintech, agriculture, retail, and beyond; measurable digital transformation across African markets.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Case Studies"
        eyebrow="Selected work"
        title="Impact you can measure"
        intro="A look at how we help organisations across the continent turn ambitious ideas into working, revenue-driving technology."
      />
      <CaseStudies showCta={false} />
      <Process />
      <Testimonials />
      <ContactCta
        title="Your project could be next"
        intro="Tell us what you’re building and we’ll show you how we can help you get there faster."
      />
    </>
  );
}
