import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { differentiators } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Why Qubulashe"
          title="A partner that is invested in your outcomes"
          intro="We combine deep engineering craft with a genuine commitment to the communities and markets we serve."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={(i % 3) * 90}
                className="group relative rounded-2xl border border-navy-900/10 bg-cloud p-7 transition-all duration-300 hover:border-teal-500/40 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal-600 ring-1 ring-navy-900/10 transition-colors group-hover:bg-teal-500 group-hover:text-navy-950 group-hover:ring-teal-500">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-soft">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
