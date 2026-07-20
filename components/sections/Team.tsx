import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { team } from "@/lib/content";

export function Team() {
  return (
    <section className="bg-cloud py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our people"
          title="The team behind the work"
          intro="Seasoned engineers, strategists, and community builders who care as much about impact as they do about code."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal
              key={member.name}
              delay={(i % 4) * 90}
              className="group overflow-hidden rounded-2xl border border-navy-900/10 bg-white"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-bold text-navy-900">{member.name}</h3>
                  <p className="text-sm text-slate-soft">{member.role}</p>
                </div>
                {/* Placeholder social link — replace with the member's profile URL. */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${member.name}’s profile`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-soft transition-colors hover:bg-teal-500/10 hover:text-teal-600"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
