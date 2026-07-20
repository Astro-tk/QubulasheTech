import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

/** Derives initials for the avatar placeholder from a full name. */
function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client voices"
          title="What our partners say"
          intro="We measure our success by the growth of the people and organisations we work with."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={t.name}
              delay={i * 100}
              className="flex h-full flex-col rounded-2xl border border-navy-900/10 bg-cloud p-7"
            >
              <Quote className="h-8 w-8 text-teal-500/40" aria-hidden />
              <blockquote className="mt-4 flex-1 text-[0.975rem] leading-relaxed text-navy-800">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div
                className="mt-6 flex gap-0.5 text-teal-500"
                aria-label="Rated 5 out of 5"
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-navy-900/10 pt-5">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-teal-400"
                  aria-hidden
                >
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block font-semibold text-navy-900">{t.name}</span>
                  <span className="block text-sm text-slate-soft">
                    {t.role}, {t.company}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
