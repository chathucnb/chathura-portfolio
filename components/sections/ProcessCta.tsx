import Image from "next/image";
import { processCta } from "@/content/process";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function ProcessCta() {
  return (
    <RevealOnScroll className="relative mt-16 overflow-hidden rounded-3xl">
      <Image
        src="/images/cta-portrait.png"
        alt=""
        fill
        sizes="(min-width: 768px) 1200px, 100vw"
        className="object-cover object-[62%_28%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />

      <div className="relative flex flex-col gap-8 px-8 py-16 text-paper md:flex-row md:items-center md:justify-between md:px-14 md:py-24">
        <div>
          <h3 className="font-display text-h3 leading-[1.05] font-medium">{processCta.heading}</h3>
          <p className="mt-3 max-w-md text-paper/70">{processCta.body}</p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <div>
            <p className="text-eyebrow font-semibold tracking-[0.12em] text-paper/50 uppercase">
              {processCta.listLabel}
            </p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {processCta.checklist.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-paper/90">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Button href={`mailto:${site.email}`} variant="accent">
            {processCta.cta}
          </Button>
        </div>
      </div>
    </RevealOnScroll>
  );
}
