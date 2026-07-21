import Link from "next/link";
import type { Project } from "@/lib/types";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <RevealOnScroll>
      <Link
        href={`/projects/${project.slug}`}
        className="group grid grid-cols-1 items-center gap-6 border-t border-ink/10 py-10 md:grid-cols-12 md:gap-10"
      >
        <div className="flex items-center gap-4 md:col-span-4">
          <span className="text-eyebrow font-semibold text-ink/30">{project.index}</span>
          <div>
            <p className="text-eyebrow font-semibold tracking-[0.1em] text-accent uppercase">
              {project.industry}
            </p>
            <p className="font-display text-2xl font-medium text-ink md:text-3xl">{project.client}</p>
            <p className="mt-1 text-sm text-ink/50">{project.role}</p>
          </div>
        </div>

        <p className="text-ink/60 md:col-span-4">{project.description}</p>

        <div className="relative md:col-span-4">
          <PlaceholderImage
            src={project.thumbnail}
            alt={`${project.client} project preview`}
            label={`${project.client} — IMAGE PLACEHOLDER`}
            aspect="aspect-[16/10]"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <AccentArrowButton className="absolute right-3 bottom-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </Link>
    </RevealOnScroll>
  );
}
