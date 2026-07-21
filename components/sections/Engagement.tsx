import { engagementCopy, engagementModels } from "@/content/engagement";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { EngagementCard } from "@/components/sections/EngagementCard";

export function Engagement() {
  return (
    <section id="engagement" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={engagementCopy.eyebrowIndex} label={engagementCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{engagementCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{engagementCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <EngagementCard key={model.name} model={model} />
          ))}
        </div>

        <RevealOnScroll className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-eyebrow font-semibold tracking-[0.14em] text-ink/40 uppercase">
            {engagementCopy.closingHeading}
          </p>
          <h3 className="font-display text-h3 font-medium text-ink">{engagementCopy.closingSubheading}</h3>
          <Button href={`mailto:${site.email}`} variant="primary">
            {engagementCopy.closingCta}
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
