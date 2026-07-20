import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { services, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

function ServiceCard({
  service,
  index,
  detailed,
}: {
  service: Service;
  index: number;
  detailed?: boolean;
}) {
  const Icon = service.icon;
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      id={detailed ? service.slug : undefined}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-navy-900/10 bg-white p-7 transition-all duration-300",
        "hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-xl hover:shadow-navy-900/5",
        detailed && "scroll-mt-28"
      )}
    >
      {/* Icon */}
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy-900 text-teal-400 transition-colors duration-300 group-hover:bg-teal-500 group-hover:text-navy-950">
        <Icon className="h-7 w-7" aria-hidden />
      </div>

      <h3 className="text-xl font-bold text-navy-900">{service.title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-soft">
        {service.description}
      </p>

      {detailed && (
        <ul className="mt-6 space-y-2.5">
          {service.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-navy-800"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex-1" />
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 transition-colors group-hover:text-teal-700">
        {detailed ? "Discuss this service" : "Learn more"}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </span>
      {/* Full-card link keeps the whole card clickable and keyboard accessible */}
      <a
        href={detailed ? "/contact" : `/services#${service.slug}`}
        className="absolute inset-0 rounded-2xl"
        aria-label={
          detailed
            ? `Discuss ${service.title} with our team`
            : `Learn more about ${service.title}`
        }
      />
    </Reveal>
  );
}

export function ServicesGrid({
  detailed = false,
  showHeading = true,
  showCta = true,
}: {
  detailed?: boolean;
  showHeading?: boolean;
  showCta?: boolean;
}) {
  return (
    <section id="services" className="bg-cloud py-20 lg:py-28">
      <Container>
        {showHeading && (
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Solutions engineered for real-world impact"
              intro="From intelligent automation to secure, scalable platforms, we cover the full stack of what a growing African business needs to compete."
            />
            {showCta && (
              <Reveal delay={120} className="shrink-0">
                <Button href="/services" variant="secondary">
                  View all services
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </Reveal>
            )}
          </div>
        )}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={i}
              detailed={detailed}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
