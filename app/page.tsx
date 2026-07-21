import { Hero } from "@/components/sections/Hero";
import { TrustBand } from "@/components/sections/TrustBand";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { WorkExamples } from "@/components/sections/WorkExamples";
import { Training } from "@/components/sections/Training";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <ServicesGrid />
      <AboutPreview />
      <WhyChooseUs />
      <Process />
      <WorkExamples />
      <Training />
      <ContactSection />
    </>
  );
}
