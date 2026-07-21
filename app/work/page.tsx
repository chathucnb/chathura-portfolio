import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { ProjectHighlightCard } from "@/components/sections/ProjectHighlightCard";

export const metadata: Metadata = {
  title: "Project Highlights — Chathura Bandara",
  description:
    "Selected product design work across FinTech, PropTech, GovTech, EdTech, and Manufacturing SaaS — from stakeholder discovery to engineering-ready hand-off.",
};

export default function WorkPage() {
  return (
    <>
      <section className="pt-16 pb-12 md:pt-20 md:pb-16">
        <Container>
          <RevealOnScroll>
            <SectionEyebrow label="PROJECT HIGHLIGHTS" />
            <h1 className="font-display mt-4 max-w-4xl text-display font-medium text-ink uppercase">
              Selected work, shipped end to end.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink/60">
              Four platforms across FinTech, PropTech, GovTech, and Manufacturing SaaS — each one led
              from stakeholder discovery workshop through information architecture, high-fidelity
              design, and engineering-ready hand-off. Real clients, real compliance constraints, and
              metrics attached to every outcome.
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectHighlightCard key={project.slug} project={project} delay={i * 0.05} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-20">
        <Container>
          <RevealOnScroll className="flex flex-col items-center gap-4 text-center">
            <p className="text-eyebrow font-semibold tracking-[0.14em] text-ink/40 uppercase">
              Want the full story?
            </p>
            <h2 className="font-display text-h3 font-medium text-ink">
              Annotated case studies available on request.
            </h2>
            <Button href={`mailto:${site.email}`} variant="primary">
              Get in touch
            </Button>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
