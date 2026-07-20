import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/lib/content";

export function CaseStudies({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="bg-cloud py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Outcomes we are proud of"
            intro="A snapshot of how our solutions translate into measurable results for the organisations we partner with."
          />
          {showCta && (
            <Reveal delay={120} className="shrink-0">
              <Button href="/case-studies" variant="secondary">
                View all case studies
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <Reveal
              as="article"
              key={study.title}
              delay={i * 100}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-medium text-teal-300 backdrop-blur-sm">
                  {study.sector}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-teal-600">
                    {study.metric}
                  </span>
                  <span className="text-sm text-slate-soft">{study.metricLabel}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900">
                  {study.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-soft">
                  {study.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
