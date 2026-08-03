import { Mail, MapPin, Clock, MessageCircle, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon, type SocialName } from "@/components/ui/SocialIcon";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

const details = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.whatsapp.display,
    href: site.whatsapp.link,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: site.location,
    href: undefined,
    external: false,
  },
  {
    icon: Clock,
    label: "Hours",
    value: site.hours,
    href: undefined,
    external: false,
  },
  {
    icon: Truck,
    label: "Delivery",
    value: `Available in ${site.serviceArea}`,
    href: undefined,
    external: false,
  },
];

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <Container>
        {showHeading && (
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what you need"
            intro="Message us on WhatsApp for the quickest reply, or send the form below and we will get back to you."
          />
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-8 text-white lg:p-10">
              <h3 className="font-display text-2xl font-bold">Get in touch</h3>
              <p className="mt-3 text-mist/70">
                Whether it is a repair, a router, a point-of-sale setup, or a
                training workshop, we are happy to help.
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
                          {...(d.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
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

              {/* Follow us */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                  Follow us
                </p>
                <ul className="mt-4 flex items-center gap-3">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-mist/80 ring-1 ring-white/10 transition-colors hover:bg-teal-500 hover:text-navy-950 hover:ring-teal-500"
                      >
                        <SocialIcon name={social.icon as SocialName} className="h-[18px] w-[18px]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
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
