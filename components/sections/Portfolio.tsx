import { projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/sections/ProjectCard";

export function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index="03" label="SELECTED WORK" />
            <SectionHeading className="mt-4">Project Highlights.</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">
            Four platforms across FinTech, PropTech, GovTech, and Manufacturing — each shipped from
            discovery workshop to engineering-ready hand-off.
          </p>
        </RevealOnScroll>

        <div className="mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <RevealOnScroll className="mt-10 flex justify-center">
          <Button href="/work" variant="primary">
            View full project highlights
          </Button>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
