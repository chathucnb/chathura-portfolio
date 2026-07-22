"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { site, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { AccentArrowButton } from "@/components/ui/AccentArrowButton";
import { LiveClock } from "@/components/layout/LiveClock";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          transparent ? "bg-transparent" : "border-b border-ink/10 bg-paper/90 backdrop-blur",
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMenuOpen(true)}
              className={cn(
                "flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300",
                transparent ? "text-paper" : "text-ink",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 flex-col items-center justify-center gap-[3px] rounded-full border transition-colors duration-300",
                  transparent ? "border-paper/30" : "border-ink/15",
                )}
              >
                <span
                  className={cn("h-px w-3 transition-colors duration-300", transparent ? "bg-paper" : "bg-ink")}
                />
                <span
                  className={cn("h-px w-3 transition-colors duration-300", transparent ? "bg-paper" : "bg-ink")}
                />
              </span>
              Menu
            </button>
            <Link
              href="/"
              className={cn(
                "font-display text-lg font-semibold tracking-tight transition-colors duration-300",
                transparent ? "text-paper" : "text-ink",
              )}
            >
              {site.brand}
              <span className="text-accent">{site.brandSuffix}</span>
            </Link>
          </div>

          <LiveClock light={transparent} />

          <Link
            href={`mailto:${site.email}`}
            className={cn(
              "group flex items-center gap-3 rounded-full border py-1.5 pr-1.5 pl-3 transition-colors duration-300",
              transparent ? "border-paper/25 hover:border-paper/50" : "border-ink/10 hover:border-ink/25",
            )}
          >
            <PlaceholderImage
              src=""
              alt={`${site.fullName} profile photo`}
              aspect="aspect-square"
              rounded
              className="h-7 w-7"
            />
            <span
              className={cn(
                "hidden text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors duration-300 sm:inline",
                transparent ? "text-paper" : "text-ink",
              )}
            >
              {site.headerCta}
            </span>
            <span
              className={cn(
                "hidden text-[11px] font-medium transition-colors duration-300 sm:inline",
                transparent ? "text-paper/60" : "text-ink/40",
              )}
            >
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
