import type { EngagementModel } from "@/lib/types";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function EngagementCard({ model }: { model: EngagementModel }) {
  return (
    <RevealOnScroll className="h-full">
      <div className="group flex h-full flex-col rounded-3xl border border-ink/10 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_20px_40px_-24px_rgba(10,10,10,0.25)]">
        <h3 className="font-display text-xl font-medium text-ink uppercase transition-colors duration-300 group-hover:text-accent">
          {model.name}
        </h3>

        <p className="mt-4 text-sm text-ink/50">{model.description}</p>

        <ul className="mt-8 flex flex-1 flex-col gap-2.5">
          {model.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-ink/70">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>

        <Button href={`mailto:${site.email}`} variant="outline" className="mt-8 w-full border-ink/15">
          {model.cta}
        </Button>
      </div>
    </RevealOnScroll>
  );
}
