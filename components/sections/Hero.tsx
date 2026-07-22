import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="pt-8 pb-20 md:pt-10 md:pb-28">
      <Container>
        <RevealOnScroll className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/hero-loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />

          <div className="relative px-6 py-20 md:px-14 md:py-28">
            <RevealOnScroll delay={0.05}>
              <p className="text-eyebrow font-semibold tracking-[0.14em] text-paper/60 uppercase">
                {site.roleLong} · {site.location}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <h1 className="font-display mt-4 max-w-2xl text-display font-medium tracking-tight text-paper uppercase">
                {site.tagline}
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={0.15}>
              <p className="mt-5 max-w-md text-paper/70">{site.subTagline}</p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2} className="mt-10 flex flex-wrap gap-4">
              <Button href={`mailto:${site.email}`} variant="accent">
                Get in touch
              </Button>
              <Button
                href={site.resumeHref}
                variant="outline"
                className="border-paper/30 text-paper hover:border-paper hover:text-paper"
              >
                Download CV
              </Button>
            </RevealOnScroll>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
