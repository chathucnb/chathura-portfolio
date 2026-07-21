"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { FaqItem } from "@/lib/types";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FaqAccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);

  return (
    <RevealOnScroll className="border-t border-ink/10 py-6">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 text-left"
      >
        <span className="flex items-center gap-4">
          <span className="text-eyebrow font-semibold text-ink/30">{item.index}</span>
          <span className="font-display text-lg font-medium text-ink uppercase md:text-xl">
            {item.question}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="mt-4 max-w-2xl pl-10 text-ink/55">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </RevealOnScroll>
  );
}
