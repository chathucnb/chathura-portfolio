import type { CaseStudySpotlight } from "@/lib/types";

export const caseStudySpotlight: CaseStudySpotlight = {
  quote:
    "Inspection time dropped 25% and follow-up inspections fell 40% — directly attributable to the redesigned capture flow catching bad photos before they ever reached the model.",
  attributionName: "INSPECTIVE",
  attributionTitle: "AI REMOTE INSPECTION PLATFORM — CLIENT: IEINC.NET (USA)",
  stats: [
    {
      index: "01",
      label: "FASTER INSPECTIONS",
      value: 25,
      suffix: "%",
      description: "A redesigned mobile capture flow, validated through field-style testing with real inspectors.",
    },
    {
      index: "02",
      label: "FEWER FOLLOW-UP VISITS",
      value: 40,
      suffix: "%",
      description: "Real-time image-quality validation caught bad photos before defect detection ever ran.",
    },
  ],
};

export const caseStudyMeta = {
  eyebrowIndex: "07",
  eyebrowLabel: "FEATURED CASE STUDY",
};
