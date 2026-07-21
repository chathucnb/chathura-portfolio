import { industries, industriesCopy } from "@/content/industries";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Industries() {
  return (
    <section id="industries" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="rounded-[2rem] border border-ink/8 bg-ink/[0.06] px-6 py-12 md:rounded-[2.5rem] md:px-14 md:py-16">
          <div className="max-w-2xl">
            <SectionEyebrow index={industriesCopy.eyebrowIndex} label={industriesCopy.eyebrowLabel} />
            <SectionHeading className="mt-4 text-h3">{industriesCopy.heading}</SectionHeading>
            <p className="mt-4 text-ink/55">{industriesCopy.subheading}</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 md:gap-4">
            {industries.map((industry, i) => (
              <RevealOnScroll key={industry.name} delay={i * 0.04}>
                <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm font-medium text-ink/75 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-paper hover:shadow-[0_16px_30px_-16px_rgba(255,75,46,0.55)]">
                  <span className="text-xs font-semibold text-accent transition-colors duration-300 group-hover:text-paper/70">
                    {industry.index}
                  </span>
                  {industry.name}
                </span>
              </RevealOnScroll>
            ))}
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
