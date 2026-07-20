import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <Container className="relative">
        <SectionHeading
          tone="light"
          eyebrow="How we work"
          title="A clear, collaborative path from idea to impact"
          intro="No black boxes and no surprises. Our four-step approach keeps you close to the work at every stage."
        />

        <ol className="mt-16 grid gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.step} delay={i * 100} className="relative">
                {/* Connector line (desktop) */}
                {i < processSteps.length - 1 && (
                  <span
                    className="absolute left-7 top-7 hidden h-px w-[calc(100%-1rem)] translate-x-8 bg-gradient-to-r from-teal-500/50 to-transparent lg:block"
                    aria-hidden
                  />
                )}
                <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-navy-800 text-teal-400">
                  <Icon className="h-6 w-6" aria-hidden />
                  <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-navy-950">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/60">
                  {step.description}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
