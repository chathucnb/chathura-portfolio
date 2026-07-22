import Image from "next/image";
import { connectCopy, connectLinks } from "@/content/connect";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";

export function Connect() {
  return (
    <section id="connect" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-ink/10 md:grid-cols-2 md:rounded-[2.5rem]">
          <div className="relative aspect-[4/5] md:aspect-auto">
            <Image
              src="/images/connect-portrait.png"
              alt={`Portrait of ${site.fullName}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-center bg-ink px-8 py-12 text-paper md:px-14 md:py-16">
            <SectionEyebrow index={connectCopy.eyebrowIndex} label={connectCopy.eyebrowLabel} light />
            <h2 className="font-display mt-4 text-h3 font-medium text-paper uppercase">
              {connectCopy.heading}
            </h2>
            <p className="mt-4 max-w-sm text-paper/60">{connectCopy.subheading}</p>

            <div className="mt-10 flex flex-col">
              {connectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-t border-paper/10 py-4 first:border-t-0"
                >
                  <div>
                    <p className="font-display text-lg font-medium text-paper transition-colors duration-300 group-hover:text-accent">
                      {link.label}
                    </p>
                    <p className="mt-0.5 text-xs text-paper/45">{link.description}</p>
                  </div>
                  <AccentArrowButton className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
