import { MessageCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

/** Full-width closing call-to-action band. */
export function ContactCta({
  title = "Need a hand with your technology?",
  intro = "Send us a message on WhatsApp and tell us what you need. We are open Monday to Saturday.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <Container>
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy-900 px-8 py-14 text-center lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mist/70">{intro}</p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                href={site.whatsapp.link}
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Chat on WhatsApp
              </Button>
              <Button
                href="/contact"
                size="lg"
                variant="secondary"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                Send a message
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
