import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { trustPoints } from "@/lib/content";

/**
 * Trust band. Shows factual details about the business (location, hours,
 * delivery area, who we serve) rather than performance statistics.
 */
export function TrustBand() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <Container className="relative">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-400">
            Here for the community
          </p>
          <p className="mt-3 text-lg text-mist/70">
            Affordable technology solutions, internet services, and digital
            skills training, based right here in Dutywa.
          </p>
        </Reveal>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {trustPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <Reveal key={point.label} delay={i * 90} className="text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400 ring-1 ring-teal-500/20">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <dt className="sr-only">{point.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-bold tracking-tight text-white lg:text-3xl">
                    {point.value}
                  </span>
                  <span className="mt-2 block text-sm text-mist/60">
                    {point.label}
                  </span>
                </dd>
              </Reveal>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
