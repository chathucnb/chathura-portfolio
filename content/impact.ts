import type { Stat } from "@/lib/types";

export const impactCopy = {
  eyebrowIndex: "06",
  eyebrowLabel: "IMPACT",
  heading: "MEASURABLE OUTCOMES.",
  subheading: "Numbers pulled directly from shipped work, not vanity metrics.",
  referenceLine: "Professional reference available on request — Nuwan Dehigaspitiya, Chief Executive Officer, BooleanLabs.",
};

export const impactStats: Stat[] = [
  {
    index: "01",
    label: "FASTER PROCESSING",
    value: 35,
    suffix: "%",
    description: "Workflow automation and LLM-integrated interfaces cut manual processing time for client teams at Sinaxosoft.",
  },
  {
    index: "02",
    label: "ENGAGEMENT LIFT",
    value: 28,
    suffix: "%",
    description: "Personalised UX features on an AI-driven gaming platform, informed by user research and behavioural data.",
  },
  {
    index: "03",
    label: "FEWER FOLLOW-UP INSPECTIONS",
    value: 40,
    suffix: "%",
    description: "Real-time image-quality validation on Inspective's mobile capture flow caught bad photos before they reached the model.",
  },
  {
    index: "04",
    label: "DATA ACCURACY GAIN",
    value: 30,
    suffix: "%",
    description: "Unifying ERP and CRM product data into one catalogue interface for Stretchline's sales team.",
  },
];
