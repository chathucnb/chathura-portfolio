import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAdjacentProject, getProjectBySlug, projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.client} — Case Study`,
    description: project.description,
  };
}

const narrative = [
  { key: "problem" as const, eyebrow: "THE PROBLEM" },
  { key: "approach" as const, eyebrow: "THE APPROACH" },
  { key: "outcome" as const, eyebrow: "THE OUTCOME" },
];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getAdjacentProject(slug);

  return (
    <>
      <section className="pb-16 md:pb-20">
        <Container>
          <RevealOnScroll>
            <Link
              href="/work"
              className="text-eyebrow inline-flex items-center gap-2 font-semibold tracking-[0.12em] text-ink/50 uppercase transition-colors hover:text-ink"
            >
              ← Back to project highlights
            </Link>
          </RevealOnScroll>

          <RevealOnScroll delay={0.05} className="mt-8">
            <p className="text-eyebrow font-semibold tracking-[0.12em] text-accent uppercase">
              {project.industry}
            </p>
            <h1 className="font-display mt-3 text-display font-medium text-ink uppercase">
              {project.client}
            </h1>
          </RevealOnScroll>

          <RevealOnScroll
            delay={0.1}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8 md:grid-cols-4"
          >
            <div>
              <p className="text-eyebrow font-semibold tracking-[0.1em] text-ink/40 uppercase">Client</p>
              <p className="mt-1 font-medium text-ink">{project.company}</p>
            </div>
            <div>
              <p className="text-eyebrow font-semibold tracking-[0.1em] text-ink/40 uppercase">Year</p>
              <p className="mt-1 font-medium text-ink">{project.year}</p>
            </div>
            <div>
              <p className="text-eyebrow font-semibold tracking-[0.1em] text-ink/40 uppercase">My Role</p>
              <p className="mt-1 font-medium text-ink">{project.role}</p>
            </div>
            <div>
              <p className="text-eyebrow font-semibold tracking-[0.1em] text-ink/40 uppercase">Focus</p>
              <p className="mt-1 font-medium text-ink">{project.services.join(", ")}</p>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      <RevealOnScroll>
        <Container>
          <PlaceholderImage
            src={project.heroImage}
            alt={`${project.client} hero`}
            label={`${project.client} — HERO IMAGE PLACEHOLDER`}
            aspect="aspect-[16/9]"
            className="rounded-3xl"
          />
        </Container>
      </RevealOnScroll>

      <Container>
        <RevealOnScroll className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl bg-ink/[0.03] p-6">
              <p className="font-display text-3xl font-medium text-ink md:text-4xl">{metric.value}</p>
              <p className="mt-2 text-sm text-ink/50">{metric.label}</p>
            </div>
          ))}
        </RevealOnScroll>
      </Container>

      <section className="py-16 md:py-24">
        <Container className="flex flex-col gap-14 md:gap-20">
          {narrative.map(({ key, eyebrow }) => (
            <RevealOnScroll
              key={key}
              className="grid grid-cols-1 gap-4 border-t border-ink/10 pt-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-3">
                <SectionEyebrow label={eyebrow} />
              </div>
              <p className="text-lg leading-relaxed text-ink/70 md:col-span-7">{project[key]}</p>
            </RevealOnScroll>
          ))}
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="flex flex-col gap-6 md:gap-8">
            {project.gallery.map((image, i) =>
              image ? (
                <RevealOnScroll key={i} delay={Math.min(i * 0.06, 0.3)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`${project.client} gallery image ${i + 1}`}
                    className="w-full rounded-2xl"
                  />
                </RevealOnScroll>
              ) : (
                <RevealOnScroll key={i} delay={Math.min(i * 0.06, 0.3)}>
                  <PlaceholderImage
                    src={image}
                    alt={`${project.client} gallery image ${i + 1}`}
                    label={`${project.client} — GALLERY IMAGE PLACEHOLDER`}
                    aspect="aspect-[4/5]"
                  />
                </RevealOnScroll>
              ),
            )}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-20">
        <Container>
          <Link href={`/projects/${nextProject.slug}`} className="group flex items-center justify-between gap-6">
            <div>
              <p className="text-eyebrow font-semibold tracking-[0.12em] text-ink/40 uppercase">
                Next Project
              </p>
              <p className="font-display mt-2 text-4xl font-medium text-ink transition-colors duration-300 group-hover:text-accent md:text-5xl">
                {nextProject.client}
              </p>
            </div>
            <AccentArrowButton className="h-14 w-14" />
          </Link>
        </Container>
      </section>
    </>
  );
}
