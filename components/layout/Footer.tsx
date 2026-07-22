import Link from "next/link";
import { site, navLinks } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <Container className="py-20 md:py-28">
        <div className="flex flex-col gap-8 border-b border-paper/15 pb-16 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display max-w-xl text-h3 leading-[1.05] font-medium">
            Let&rsquo;s build something worth returning to.
          </h2>
          <Button href={`mailto:${site.email}`} variant="accent" className="w-fit">
            {site.headerCta}
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-xl font-semibold tracking-tight">
              {site.brand}
              <span className="text-accent">{site.brandSuffix}</span>
            </span>
            <p className="mt-4 max-w-[24ch] text-sm text-paper/50">{site.tagline}</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-eyebrow font-semibold tracking-[0.14em] text-paper/40 uppercase">
              Navigate
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-paper/70 transition-colors hover:text-paper"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-eyebrow font-semibold tracking-[0.14em] text-paper/40 uppercase">
              Connect
            </span>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-paper/70 transition-colors hover:text-paper"
            >
              {site.email}
            </a>
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-paper/70 transition-colors hover:text-paper"
              >
                {social.label}
              </a>
            ))}
            <a
              href={site.resumeHref}
              className="text-sm text-paper/70 transition-colors hover:text-paper"
            >
              Download CV
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-eyebrow font-semibold tracking-[0.14em] text-paper/40 uppercase">
              Status
            </span>
            <span className="flex items-center gap-2 text-sm text-paper/70">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {site.availability} — full-time, freelance &amp; consulting
            </span>
            <span className="text-sm text-paper/50">{site.location}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs text-paper/40 md:flex-row md:items-center md:justify-between">
          <span>{site.copyright}</span>
          <span>Designed &amp; built by {site.brand}</span>
        </div>
      </Container>
    </footer>
  );
}
