import Link from "next/link";
import type { Project } from "@/lib/types";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";

export function ProjectHighlightCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <RevealOnScroll delay={delay}>
      <Link href={`/projects/${project.slug}`} className="group block">
        <PlaceholderImage
          src={project.thumbnail}
          alt={`${project.client} project preview`}
          label={`${project.client} — IMAGE PLACEHOLDER`}
          aspect="aspect-[4/3]"
          className="rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
        />

        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-eyebrow font-semibold tracking-[0.1em] text-accent uppercase">
              {project.index} · {project.industry}
            </p>
            <h3 className="font-display mt-2 text-3xl font-medium text-ink transition-colors duration-300 group-hover:text-accent md:text-4xl">
              {project.client}
            </h3>
            <p className="mt-1 text-sm text-ink/45">{project.company}</p>
          </div>
          <AccentArrowButton className="mt-1 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
        </div>

        <p className="mt-4 max-w-lg text-ink/60">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.metrics.map((metric) => (
            <span
              key={metric.label}
              className="rounded-full border border-ink/10 px-4 py-2 text-xs font-medium text-ink/70"
            >
              <span className="font-display font-semibold text-ink">{metric.value}</span>{" "}
              {metric.label}
            </span>
          ))}
        </div>
      </Link>
    </RevealOnScroll>
  );
}
