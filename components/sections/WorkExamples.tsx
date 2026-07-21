import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { workExamples } from "@/lib/content";

/**
 * "How we help" section.
 *
 * These are illustrative examples of the work we do, not client case studies.
 * The intro copy states this plainly so nothing here reads as a claimed result.
 */
export function WorkExamples({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="bg-cloud py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="How we help"
            title="What our work looks like in practice"
            intro="A few common examples of the jobs we take on, so you can see how we would approach yours."
          />
          {showCta && (
            <Reveal delay={120} className="shrink-0">
              <Button href="/our-work" variant="secondary">
                See how we help
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {workExamples.map((example, i) => (
            <Reveal
              as="article"
              key={example.title}
              delay={i * 100}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={example.image}
                  alt={example.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-medium text-teal-300 backdrop-blur-sm">
                  {example.audience}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-snug text-navy-900">
                  {example.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-soft">
                  {example.summary}
                </p>
                <div className="mt-4 flex-1" />
                <p className="rounded-xl bg-cloud p-4 text-sm leading-relaxed text-navy-800">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-teal-600">
                    What we do
                  </span>
                  {example.outcome}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
