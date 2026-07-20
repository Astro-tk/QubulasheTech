import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { impactHighlights } from "@/lib/content";

export function AboutPreview() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Imagery */}
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[5/6] overflow-hidden rounded-3xl">
              {/* Unsplash — mentor teaching young people technology. Replace with a licensed / branded photo. */}
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="A mentor guiding a group of young learners working on laptops"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Overlapping accent panel */}
            <div className="absolute -bottom-6 -right-4 hidden max-w-[15rem] rounded-2xl bg-navy-900 p-6 text-white shadow-xl sm:block">
              <p className="font-display text-lg font-semibold leading-snug">
                &ldquo;Talent is everywhere. Opportunity is not.&rdquo;
              </p>
              <p className="mt-2 text-sm text-teal-400">We&apos;re changing that.</p>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal-600">
                <span className="h-px w-6 bg-teal-500" aria-hidden />
                Our story
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Building technology and opportunity, together
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-lg leading-relaxed text-slate-soft">
                For roughly a decade, Qubulashe Tech Innovations has helped
                organisations across the continent transform how they work.
                But great technology means little if it leaves people behind.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 leading-relaxed text-slate-soft">
                That is why our commercial work funds a bigger mission: bringing
                cybersecurity awareness, networking fundamentals, and real job
                opportunities to rural and disadvantaged youth and families, and
                building resilient tech ecosystems that last.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-5">
              {impactHighlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal as="li" key={item.title} delay={260 + i * 80} className="flex gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy-900">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-slate-soft">
                        {item.description}
                      </span>
                    </span>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={520}>
              <div className="mt-9">
                <Button href="/about" variant="secondary">
                  More about our mission
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
