import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { trainingTopics } from "@/lib/content";

/** Rural Youth Digital Training, broken out into its own section. */
export function Training() {
  return (
    <section id="training" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Copy + topics */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal-600">
                <span className="h-px w-6 bg-teal-500" aria-hidden />
                Rural youth digital training
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
                Digital skills for young people in rural areas
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-lg leading-relaxed text-slate-soft">
                We run practical workshops for schools and community groups,
                covering the skills that open doors to work and further study.
              </p>
            </Reveal>

            <ul className="mt-9 space-y-5">
              {trainingTopics.map((topic, i) => {
                const Icon = topic.icon;
                return (
                  <Reveal
                    as="li"
                    key={topic.title}
                    delay={200 + i * 70}
                    className="flex gap-4"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy-900">
                        {topic.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-slate-soft">
                        {topic.description}
                      </span>
                    </span>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={580}>
              <div className="mt-9">
                <Button href="/contact">
                  Book a workshop
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Imagery */}
          <Reveal delay={160} className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              {/* Unsplash — young people learning computer skills. Replace with a real photo from your workshops. */}
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="A facilitator helping young learners working on laptops during a workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
