import { services, servicesCopy } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ServiceRow } from "@/components/sections/ServiceRow";

export function Services() {
  return (
    <section id="services" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={servicesCopy.eyebrowIndex} label={servicesCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{servicesCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{servicesCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12">
          {services.map((service) => (
            <ServiceRow key={service.index} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
