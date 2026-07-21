import type { EngagementModel } from "@/lib/types";

export const engagementCopy = {
  eyebrowIndex: "08",
  eyebrowLabel: "ENGAGEMENT",
  heading: "WAYS TO WORK TOGETHER.",
  subheading: "From a single product flow to owning a design system at scale.",
  closingHeading: "OPEN TO THE RIGHT ROLE.",
  closingSubheading: "LET'S TALK ABOUT FIT.",
  closingCta: "GET IN TOUCH",
};

export const engagementModels: EngagementModel[] = [
  {
    name: "FULL-TIME & LEADERSHIP ROLES",
    description:
      "Senior or lead product designer roles owning end-to-end design and design-system governance at enterprise scale.",
    features: [
      "End-to-end product ownership",
      "Design system governance",
      "Agile squad embedding",
      "Stakeholder workshop facilitation",
    ],
    cta: "Get in touch",
  },
  {
    name: "FREELANCE & CONTRACT PROJECTS",
    description:
      "Scoped design engagements — from a single product flow to a full platform — for teams that need senior-level execution fast.",
    features: [
      "Discovery & IA mapping",
      "High-fidelity UI & prototypes",
      "Engineering-ready hand-off",
      "1,000+ freelance projects delivered",
    ],
    cta: "Get in touch",
  },
  {
    name: "DESIGN SYSTEM CONSULTING",
    description:
      "Auditing, building, or scaling a component library and design tokens so design and engineering stop drifting apart.",
    features: [
      "Component library audits",
      "Design token architecture",
      "Cross-team consistency reviews",
      "Hand-off documentation",
    ],
    cta: "Get in touch",
  },
];
