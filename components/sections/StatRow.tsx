import type { Stat } from "@/lib/types";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink/10 pt-12 md:grid-cols-4">
      {stats.map((stat, i) => (
        <RevealOnScroll key={stat.label} delay={i * 0.08}>
          <p className="text-eyebrow font-semibold tracking-[0.12em] text-ink/40 uppercase">
            {stat.label}
          </p>
          <p className="font-display mt-2 text-4xl font-medium text-ink md:text-5xl">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-2 max-w-[26ch] text-sm text-ink/50">{stat.description}</p>
        </RevealOnScroll>
      ))}
    </div>
  );
}
