import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const trustPoints = [
  "AI & software engineering",
  "A decade of delivery",
  "Rooted in African markets",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cloud pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      {/* Soft accent wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_10%,rgba(18,199,186,0.10),transparent_60%)]"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm font-medium text-teal-700">
                <Sparkles className="h-4 w-4" aria-hidden />
                AI & software for African growth
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[length:var(--text-display)] font-bold leading-[var(--text-display--line-height)] tracking-[var(--text-display--letter-spacing)] text-navy-900">
                Technology that turns{" "}
                <span className="text-gradient">African talent</span> into
                lasting growth
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-soft">
                We craft cutting-edge AI and software solutions that help
                startups scale, modernise established businesses, and build
                resilient tech ecosystems across the continent.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="/contact" size="lg">
                  Start a project
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
                <Button href="/services" size="lg" variant="secondary">
                  Explore our services
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {trustPoints.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 text-sm font-medium text-navy-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-teal-500" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={200} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy-900 shadow-2xl shadow-navy-900/20 ring-1 ring-navy-900/10">
                {/* Unsplash — African tech team collaborating. Replace with a licensed / branded photo. */}
                <Image
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1400&q=80"
                  alt="A team of technologists collaborating around laptops in a bright modern office"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-navy-950/50 via-transparent to-transparent"
                  aria-hidden
                />
              </div>

              {/* Floating metric card */}
              <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-sm sm:block">
                <p className="font-display text-3xl font-bold text-navy-900">
                  8,000+
                </p>
                <p className="mt-1 text-sm text-slate-soft">
                  youth reached through
                  <br />
                  our training programmes
                </p>
              </div>

              {/* Floating accent chip */}
              <div className="absolute -right-3 top-6 hidden rounded-2xl bg-teal-500 px-4 py-3 text-navy-950 shadow-lg shadow-teal-500/30 md:block">
                <p className="font-display text-lg font-bold leading-none">10+ yrs</p>
                <p className="mt-1 text-xs font-medium">of digital transformation</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
