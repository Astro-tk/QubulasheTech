import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Consistent hero used at the top of interior pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20 text-white lg:pt-44 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <Container className="relative">
        {/* Breadcrumb */}
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-mist/60">
              <li>
                <Link href="/" className="transition-colors hover:text-teal-400">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li className="font-medium text-teal-400" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={80}>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal-400">
            <span className="h-px w-6 bg-teal-500" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={140}>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist/70">
            {intro}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
