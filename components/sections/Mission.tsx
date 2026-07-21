import { missionCopy, missionStats } from "@/content/mission";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Mission() {
  return (
    <section id="mission" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <RevealOnScroll className="flex flex-col gap-6 md:w-1/2">
            <div className="flex items-center justify-between">
              <SectionEyebrow index={missionCopy.eyebrowIndex} label={missionCopy.eyebrowLabel} />
              <span className="text-eyebrow text-ink/40 uppercase">{missionCopy.meta}</span>
            </div>
            <p className="font-display text-h3 leading-[1.15] font-medium text-ink">
              {missionCopy.bio}
            </p>
          </RevealOnScroll>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 md:w-1/2 md:grid-cols-2">
            {missionStats.map((stat, i) => (
              <RevealOnScroll key={stat.label} delay={i * 0.08}>
                <dt className="text-eyebrow font-semibold tracking-[0.12em] text-ink/40 uppercase">
                  {stat.index} {stat.label}
                </dt>
                <dd className="font-display mt-2 text-4xl font-medium text-ink md:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mt-2 max-w-[26ch] text-sm text-ink/50">{stat.description}</p>
              </RevealOnScroll>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
