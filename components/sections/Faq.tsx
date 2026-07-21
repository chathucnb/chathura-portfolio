import { faqCopy, faqItems } from "@/content/faq";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { FaqAccordionItem } from "@/components/sections/FaqAccordionItem";

export function Faq() {
  return (
    <section id="faq" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={faqCopy.eyebrowIndex} label={faqCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{faqCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{faqCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12">
          {faqItems.map((item) => (
            <FaqAccordionItem key={item.index} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
