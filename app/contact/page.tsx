import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Qubulashe Tech Innovations. Tell us about your project or community initiative; we reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title="Let’s build what’s next, together"
        intro="Start a project, ask a question, or explore a community partnership. However we can help, we’re listening."
      />
      <ContactSection showHeading={false} />
    </>
  );
}
