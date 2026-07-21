"use client";

import { useState } from "react";
import Link from "next/link";
import { site, navLinks } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";
import { LiveClock } from "@/components/layout/LiveClock";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <Container className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase"
            >
              <span className="flex h-8 w-8 flex-col items-center justify-center gap-[3px] rounded-full border border-ink/15">
                <span className="h-px w-3 bg-ink" />
                <span className="h-px w-3 bg-ink" />
              </span>
              Menu
            </button>
            <Link
              href="/"
              className="font-display text-lg font-semibold tracking-tight text-ink"
            >
              {site.brand}
              <span className="text-accent">{site.brandSuffix}</span>
            </Link>
          </div>

          <LiveClock />

          <Link
            href={`mailto:${site.email}`}
            className="group flex items-center gap-3 rounded-full border border-ink/10 py-1.5 pr-1.5 pl-3 transition-colors hover:border-ink/25"
          >
            <PlaceholderImage
              src=""
              alt={`${site.fullName} profile photo`}
              aspect="aspect-square"
              rounded
              className="h-7 w-7"
            />
            <span className="hidden text-[11px] font-semibold tracking-[0.1em] text-ink uppercase sm:inline">
              {site.headerCta}
            </span>
            <span className="hidden text-[11px] font-medium text-ink/40 sm:inline">
              /{site.availability}
            </span>
            <AccentArrowButton />
          </Link>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} />
    </>
  );
}
