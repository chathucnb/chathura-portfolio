import { caseStudyMeta, caseStudySpotlight } from "@/content/caseStudySpotlight";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function CaseStudySpotlight() {
  return (
    <section className="bg-ink py-20 text-paper md:py-28">
      <Container>
        <RevealOnScroll>
          <SectionEyebrow index={caseStudyMeta.eyebrowIndex} label={caseStudyMeta.eyebrowLabel} light />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <p className="font-display mt-8 max-w-4xl text-h3 leading-[1.15] font-medium">
            &ldquo;{caseStudySpotlight.quote}&rdquo;
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <p className="mt-6 text-sm tracking-[0.06em] text-paper/50 uppercase">
            {caseStudySpotlight.attributionName} — {caseStudySpotlight.attributionTitle}
          </p>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-paper/15 pt-12 md:grid-cols-2">
          {caseStudySpotlight.stats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <p className="text-eyebrow font-semibold tracking-[0.12em] text-paper/40 uppercase">
                {stat.label}
              </p>
              <p className="font-display mt-2 text-4xl font-medium md:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 max-w-[32ch] text-sm text-paper/50">{stat.description}</p>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
