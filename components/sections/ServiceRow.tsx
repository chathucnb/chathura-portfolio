import type { Service } from "@/lib/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";

export function ServiceRow({ service }: { service: Service }) {
  return (
    <RevealOnScroll>
      <div className="group flex flex-col gap-2 border-t border-ink/10 py-8 transition-colors duration-300 md:flex-row md:items-center md:gap-10 md:py-10">
        <span className="text-eyebrow font-semibold text-ink/30 md:w-16">{service.index}</span>
        <h3 className="font-display text-2xl font-medium text-ink uppercase transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent md:w-1/3 md:text-3xl">
          {service.title}
        </h3>
        <p className="text-ink/50 transition-transform duration-300 group-hover:translate-x-2 md:flex-1">
          {service.description}
        </p>
        <AccentArrowButton className="hidden shrink-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:flex" />
      </div>
    </RevealOnScroll>
  );
}
