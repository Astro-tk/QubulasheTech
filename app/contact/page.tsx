import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Qubulashe Tech Innovations in Dutywa, Eastern Cape. WhatsApp 073 9142 658 or send us a message. Open Monday to Saturday, 8:00 AM to 5:00 PM.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title="Tell us what you need"
        intro="Message us on WhatsApp for the quickest reply, or send the form below and we will come back to you."
      />
      <ContactSection showHeading={false} />
    </>
  );
}
