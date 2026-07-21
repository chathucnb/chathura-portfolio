import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="pt-16 pb-20 md:pt-24 md:pb-28">
      <Container>
        <RevealOnScroll>
          <p className="text-eyebrow font-semibold tracking-[0.14em] text-ink/50 uppercase">
            {site.roleLong} · {site.location}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.05}>
          <h1 className="font-display mt-4 max-w-2xl text-display font-medium tracking-tight text-ink uppercase">
            {site.tagline}
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <p className="mt-5 max-w-md text-ink/55">{site.subTagline}</p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.12} className="mt-10 flex flex-wrap gap-4">
          <Button href={`mailto:${site.email}`} variant="primary">
            Get in touch
          </Button>
          <Button href={site.resumeHref} variant="outline">
            Download CV
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
