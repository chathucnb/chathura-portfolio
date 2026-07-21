import { processCta } from "@/content/process";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function ProcessCta() {
  return (
    <RevealOnScroll className="mt-16 flex flex-col gap-8 rounded-3xl bg-ink px-8 py-12 text-paper md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
      <div>
        <h3 className="font-display text-h3 leading-[1.05] font-medium">{processCta.heading}</h3>
        <p className="mt-3 max-w-md text-paper/60">{processCta.body}</p>
      </div>

      <div className="flex flex-col gap-6 md:items-end">
        <div>
          <p className="text-eyebrow font-semibold tracking-[0.12em] text-paper/40 uppercase">
            {processCta.listLabel}
          </p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {processCta.checklist.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-paper/80">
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
    </RevealOnScroll>
  );
}
