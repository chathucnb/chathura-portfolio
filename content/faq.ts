import type { FaqItem } from "@/lib/types";

export const faqCopy = {
  eyebrowIndex: "09",
  eyebrowLabel: "FAQ",
  heading: "QUICK ANSWERS.",
  subheading: "Everything worth knowing before we talk.",
};

export const faqItems: FaqItem[] = [
  {
    index: "01",
    question: "WHAT KIND OF WORK DO YOU TAKE ON?",
    answer:
      "Full-time and leadership product design roles, freelance/contract engagements, and design-system consulting — across FinTech, enterprise SaaS, and regulated platforms. See the Engagement section above for how each works.",
  },
  {
    index: "02",
    question: "HAVE YOU WORKED ON REGULATED OR COMPLIANCE-HEAVY PRODUCTS?",
    answer:
      "Yes — treasury and FX platforms validated across EU/MEA jurisdictions, banking-adjacent mobile products at Bank of Ceylon, and AI gaming platforms validated against multi-jurisdiction regulatory constraints without compromising usability.",
  },
  {
    index: "03",
    question: "DO YOU WORK DIRECTLY WITH ENGINEERING?",
    answer:
      "Always. A background in software engineering means hand-off includes annotated wireframes with explicit API context, and I sit with front-end engineers during build to resolve edge cases the wireframes didn't anticipate.",
  },
  {
    index: "04",
    question: "WHAT TOOLS DO YOU DESIGN IN?",
    answer:
      "Figma, FigJam, and Adobe XD for design and prototyping, with markup-literate HTML/CSS fluency that keeps engineering conversations grounded in what's actually buildable.",
  },
  {
    index: "05",
    question: "CAN YOU OWN A DESIGN SYSTEM AT SCALE?",
    answer:
      "Yes — built and governed component libraries and design tokens across 6+ concurrent SaaS platforms, keeping every build pixel-consistent instead of accumulating one-off UI variants.",
  },
  {
    index: "06",
    question: "ARE YOU AVAILABLE FOR FREELANCE WORK?",
    answer:
      "Currently full-time at Sinaxosoft in Dubai, and open to select freelance, contract, and consulting engagements outside of that. Reach out to discuss fit and timeline.",
  },
];
