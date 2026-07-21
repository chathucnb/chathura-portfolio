import { processCopy, processSteps } from "@/content/process";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProcessStep } from "@/components/sections/ProcessStep";
import { ProcessCta } from "@/components/sections/ProcessCta";

export function Process() {
  return (
    <section id="process" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={processCopy.eyebrowIndex} label={processCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{processCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{processCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12">
          {processSteps.map((step) => (
            <ProcessStep key={step.index} step={step} />
          ))}
        </div>

        <ProcessCta />
      </Container>
    </section>
  );
}
