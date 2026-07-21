import type { ProcessStep } from "@/lib/types";

export const processCopy = {
  eyebrowIndex: "05",
  eyebrowLabel: "PROCESS",
  heading: "HOW I WORK.",
  subheading: "Direct with stakeholders, not behind a wireframe wall — I run the workshop, not just attend it.",
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    stage: "DISCOVER",
    title: "Stakeholder Workshops",
    description:
      "I run discovery workshops directly with business stakeholders — not behind a wireframe wall — to separate genuine regulatory constraints from \"how we've always done it.\"",
  },
  {
    index: "02",
    stage: "MAP",
    title: "Information Architecture",
    description:
      "Mapping how transactions, alerts, workflows, or content should be grouped and surfaced, validated against real navigation and user flow before design starts.",
  },
  {
    index: "03",
    stage: "DESIGN",
    title: "High-Fidelity UI",
    description:
      "Wireframes and prototypes built from a shared design system — component-consistent across every concurrent build, not one-off screens.",
  },
  {
    index: "04",
    stage: "HAND OFF",
    title: "Engineering-Ready Specs",
    description:
      "Annotated wireframes with explicit API endpoint mappings, so engineering builds directly without a clarification round-trip.",
  },
  {
    index: "05",
    stage: "ITERATE",
    title: "Build Support",
    description:
      "I sit with front-end engineers during build to resolve edge cases the wireframes didn't anticipate, rather than handing off and disappearing.",
  },
];

export const processCta = {
  heading: "LET'S BUILD SOMETHING PRECISE.",
  body: "Tell me about your product, your constraints, and where you need senior design ownership.",
  listLabel: "WHAT YOU GET",
  checklist: ["Discovery call", "Portfolio walkthrough", "Scope & fit check"],
  cta: "BOOK A CALL",
};
