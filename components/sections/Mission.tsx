import { missionCopy, missionStats } from "@/content/mission";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";
import { ProfileCard } from "@/components/sections/ProfileCard";

export function Mission() {
  return (
    <section id="mission" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[364px_1fr] md:items-start">
          <div className="flex justify-center md:sticky md:top-28 md:justify-start">
            <ProfileCard />
          </div>

          <div className="flex flex-col gap-16">
            <div>
              <RevealOnScroll className="flex items-center justify-between">
                <SectionEyebrow index={missionCopy.eyebrowIndex} label={missionCopy.eyebrowLabel} />
                <span className="text-eyebrow text-ink/40 uppercase">{missionCopy.meta}</span>
              </RevealOnScroll>

              <ScrollRevealText
                text={missionCopy.bio}
                className="font-display mt-6 text-h3 leading-[1.15] font-medium"
              />
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink/10 pt-12 md:grid-cols-4">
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
        </div>
      </Container>
    </section>
  );
}
