import { blogCopy, blogPosts } from "@/content/blog";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function BlogTeaser() {
  return (
    <section className="border-t border-ink/10 py-20 md:py-28">
      <Container>
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionEyebrow index={blogCopy.eyebrowIndex} label={blogCopy.eyebrowLabel} />
            <SectionHeading className="mt-4">{blogCopy.heading}</SectionHeading>
          </div>
          <p className="max-w-sm text-ink/50">{blogCopy.subheading}</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <RevealOnScroll key={post.title} className="group">
              <PlaceholderImage
                src=""
                alt={post.title}
                label="ARTICLE COVER — IMAGE PLACEHOLDER"
                aspect="aspect-[4/3]"
              />
              <div className="mt-5 flex items-center gap-3 text-xs tracking-[0.1em] text-ink/40 uppercase">
                <span>{post.date}</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {post.category}
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl font-medium text-ink">{post.title}</h3>
              <p className="mt-2 text-sm text-ink/50">{post.excerpt}</p>
              <span className="mt-4 inline-block text-xs font-semibold tracking-[0.1em] text-ink/30 uppercase">
                Read article — coming soon
              </span>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
