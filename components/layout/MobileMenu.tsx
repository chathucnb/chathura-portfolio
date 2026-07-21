"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import type { NavLink } from "@/lib/types";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col bg-paper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex h-20 items-center justify-between px-6 md:px-10">
            <span className="font-display text-lg font-semibold tracking-tight">
              {site.brand}
              <span className="text-accent">{site.brandSuffix}</span>
            </span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 1L13 13M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-6 md:px-10">
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-display block py-3 text-4xl font-medium tracking-tight text-ink uppercase transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center justify-between px-6 pb-10 md:px-10">
            <a href={`mailto:${site.email}`} className="text-sm text-ink/60">
              {site.email}
            </a>
            <Button href={`mailto:${site.email}`} variant="accent" onClick={onClose}>
              {site.headerCta}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
