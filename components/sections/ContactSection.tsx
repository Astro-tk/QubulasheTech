import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

const details = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Office",
    value: `${site.address.line1}, ${site.address.line2}, ${site.address.country}`,
    href: undefined,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 08:00–17:00 SAST",
    href: undefined,
  },
];

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <Container>
        {showHeading && (
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build what’s next"
            intro="Tell us about your project or your community initiative. We reply to every enquiry within one business day."
          />
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-8 text-white lg:p-10">
              <h3 className="font-display text-2xl font-bold">Talk to our team</h3>
              <p className="mt-3 text-mist/70">
                Whether you are launching a startup, modernising an enterprise, or
                partnering on community impact, we would love to hear from you.
              </p>
              <ul className="mt-8 space-y-6">
                {details.map((d) => {
                  const Icon = d.icon;
                  const content = (
                    <>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-teal-400">
                          {d.label}
                        </span>
                        <span className="mt-1 block text-sm text-mist/80">
                          {d.value}
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={d.label}>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="flex items-start gap-4 transition-colors hover:text-teal-400"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
