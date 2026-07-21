import type { ProcessStep as ProcessStepType } from "@/lib/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function ProcessStep({ step }: { step: ProcessStepType }) {
  return (
    <RevealOnScroll>
      <div className="grid grid-cols-1 gap-3 border-t border-ink/10 py-8 md:grid-cols-12 md:items-start md:gap-6 md:py-10">
        <span className="text-eyebrow font-semibold text-ink/30 md:col-span-1">{step.index}</span>
        <span className="text-eyebrow font-semibold tracking-[0.12em] text-accent uppercase md:col-span-2">
          {step.stage}
        </span>
        <h3 className="font-display text-xl font-medium text-ink md:col-span-3">{step.title}</h3>
        <p className="text-ink/50 md:col-span-6">{step.description}</p>
      </div>
    </RevealOnScroll>
  );
}
