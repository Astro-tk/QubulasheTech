import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { WorkExamples } from "@/components/sections/WorkExamples";
import { Process } from "@/components/sections/Process";
import { Training } from "@/components/sections/Training";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Examples of how Qubulashe Tech Innovations helps homes, small businesses, schools, and NGOs in Dutywa with technology, connectivity, and digital skills.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Work"
        eyebrow="How we help"
        title="The kind of work we take on"
        intro="Every job is different, but these examples show how we approach the technology problems people bring to us most often."
      />
      <WorkExamples showCta={false} />
      <Process />
      <Training />
      <ContactCta />
    </>
  );
}
