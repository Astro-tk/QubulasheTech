import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { posts } from "@/lib/content";

/** Formats an ISO date string as e.g. "18 Jun 2026". */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BlogPreview({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="insights" className="bg-cloud py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Insights"
            title="Ideas worth sharing"
            intro="Perspectives on AI, security, and building an inclusive tech economy across Africa."
          />
          {showCta && (
            <Reveal delay={120} className="shrink-0">
              <Button href="/blog" variant="secondary">
                Read the blog
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal
              as="article"
              key={post.slug}
              delay={i * 100}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-navy-950">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-slate-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                    {formatDate(post.date)}
                  </span>
                  <span aria-hidden>•</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-teal-700">
                  {/* Placeholder posts — link points to the blog index for now. */}
                  <Link href="/blog" className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-soft">
                  {post.excerpt}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
