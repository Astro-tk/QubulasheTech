import Link from "next/link";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon, type SocialName } from "@/components/ui/SocialIcon";
import { site, navLinks } from "@/lib/site";
import { services } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-mist/70">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
          {/* Brand + blurb */}
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist/60">
              {site.description}
            </p>
            <p className="mt-6 font-display text-lg font-medium text-white">
              Technology Solutions for
              <span className="text-teal-400"> Business &amp; Community</span>
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition-colors hover:text-teal-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={site.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 transition-colors hover:text-teal-400"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-start gap-3 break-all transition-colors hover:text-teal-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                <span>{site.location}</span>
              </li>
              <li className="inline-flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-mist/50">
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-3">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-mist/70 ring-1 ring-white/10 transition-colors hover:bg-teal-500 hover:text-navy-950 hover:ring-teal-500"
                >
                  <SocialIcon name={social.icon as SocialName} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
