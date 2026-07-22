import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";

const grainSvg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>";
const grainDataUri = `url("data:image/svg+xml,${encodeURIComponent(grainSvg)}")`;

export function Hero() {
  return (
    <section className="relative -mt-20 flex min-h-[100dvh] items-center overflow-hidden">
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

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: grainDataUri, backgroundRepeat: "repeat" }}
      />

      <Container className="relative">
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
      </Container>
    </section>
  );
}
