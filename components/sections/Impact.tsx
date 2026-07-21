import { impactCopy, impactStats } from "@/content/impact";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { StatRow } from "@/components/sections/StatRow";

export function Impact() {
  return (
    <section id="impact" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={impactCopy.eyebrowIndex} label={impactCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{impactCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{impactCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12">
          <StatRow stats={impactStats} />
        </div>

        <RevealOnScroll className="mt-12 border-t border-ink/10 pt-8">
          <p className="text-sm text-ink/45">{impactCopy.referenceLine}</p>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
