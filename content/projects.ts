import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "silkworm",
    index: "01",
    client: "SILKWORM",
    company: "Multi-national treasury client",
    industry: "FinTech SaaS · EU/MEA Markets",
    role: "Discovery Lead, IA & UX Design",
    year: "2025",
    description:
      "A financial transaction management suite giving treasury teams self-service visibility into bulk transactions and FX alerts across EU and MEA compliance regimes.",
    thumbnail: "/images/projects/silkworm/Cover page.png",
    heroImage: "/images/projects/silkworm/Cover page.png",
    services: ["Stakeholder Discovery Workshops", "Information Architecture", "Design-to-Engineering Hand-off"],
    metrics: [
      { value: "4", label: "EU/MEA-COMPLIANT MODULES SHIPPED" },
      { value: "1", label: "STANDARDISED FX ALERT PATTERN REUSED ACROSS ALL MODULES" },
    ],
    problem:
      "Treasury and finance teams had no self-service visibility into transactions — working through fragmented legacy interfaces across EU and MEA compliance regimes that handled FX alerts and bulk payments very differently from one market to the next.",
    approach:
      "I personally led requirement workshops with treasury, finance, and compliance stakeholders across both regions to pull apart which rules were genuinely regulatory versus just \"how we've always done it.\" I owned the information architecture — how transactions, approvals, and FX alerts should be grouped and surfaced — and designed the core transaction dashboard and approval workflow screens myself. Wireframes shipped with explicit API endpoint mappings so engineering could build directly without a clarification round-trip, and I made the call to standardise FX alert components into one reusable pattern across all 4 modules instead of letting each region request a bespoke layout.",
    outcome:
      "Launched 4 EU/MEA-compliant modules giving treasury teams self-service visibility into bulk transactions and FX alerts — shipped pixel-consistent across all four, with the standardised alert pattern cutting design and build time on later modules.",
    gallery: [
      "/images/projects/silkworm/02 · META.png",
      "/images/projects/silkworm/03 · PROBLEM.png",
      "/images/projects/silkworm/04 · GOAL.png",
      "/images/projects/silkworm/05 · PROCESS.png",
      "/images/projects/silkworm/06 · RESEARCH APPROACH.png",
      "/images/projects/silkworm/07 · FINDINGS.png",
      "/images/projects/silkworm/08 · INSIGHT.png",
      "/images/projects/silkworm/09 · COMPETITIVE.png",
      "/images/projects/silkworm/10 · PERSONAS.png",
      "/images/projects/silkworm/11 · JTBD.png",
      "/images/projects/silkworm/12 · PRIORITISATION.png",
      "/images/projects/silkworm/13 · PAIN → FIX.png",
      "/images/projects/silkworm/14 · APP STRUCTURE.png",
      "/images/projects/silkworm/15 · NAV MODEL.png",
      "/images/projects/silkworm/16 · FLOW_ SEND.png",
      "/images/projects/silkworm/17 · FLOW_ ONBOARDING.png",
      "/images/projects/silkworm/18 · WIREFRAMES.png",
      "/images/projects/silkworm/19 · DS_ COLOUR.png",
      "/images/projects/silkworm/20 · DS_ TYPE.png",
      "/images/projects/silkworm/21 · DS_ COMPONENTS.png",
      "/images/projects/silkworm/22 · THESIS.png",
      "/images/projects/silkworm/23 · PILLARS.png",
      "/images/projects/silkworm/24 · FEATURES.png",
      "/images/projects/silkworm/25 · UI BREAKDOWN.png",
      "/images/projects/silkworm/26 · ONBOARDING.png",
      "/images/projects/silkworm/27 · CORE SCREENS.png",
      "/images/projects/silkworm/28 · TESTING.png",
      "/images/projects/silkworm/29 · OUTCOME.png",
      "/images/projects/silkworm/30 · FOOTER.png",
      "/images/projects/silkworm/Frame 427319622.png",
      "/images/projects/silkworm/Frame 427319629.png",
      "/images/projects/silkworm/Preview 05.png",
      "/images/projects/silkworm/Before ending.png",
    ],
  },
  {
    slug: "inspective",
    index: "02",
    client: "INSPECTIVE",
    company: "IEINC.net (USA)",
    industry: "PropTech · GovTech",
    role: "End-to-End Flow Design & Field Validation",
    year: "2023",
    description:
      "An AI remote property inspection platform — redesigning the inspector's mobile capture flow to catch bad photos before they ever reached the computer-vision model.",
    thumbnail: "",
    heroImage: "",
    services: ["Mobile Capture Flow Design", "CV Engineering Collaboration", "Field-Style Testing"],
    metrics: [
      { value: "25%", label: "FASTER INSPECTIONS" },
      { value: "40%", label: "FEWER FOLLOW-UP INSPECTIONS" },
      { value: "2 WKS", label: "MVP SHIPPED AHEAD OF SCHEDULE" },
    ],
    problem:
      "Inspectors needed a reliable mobile capture flow for remote property inspections, but rushed photo capture and raw computer-vision output created unreliable defect detection and a high rate of costly follow-up inspections.",
    approach:
      "I personally redesigned the inspector's step-by-step capture flow end-to-end — mapping every screen from job arrival through final submission — and sat with the CV engineering team to see exactly where bad input broke their model. I made the call to insert real-time image-quality validation before defect detection ever ran, designed the in-the-moment capture guidance (framing, lighting, distance cues) shown to inspectors on-device, and validated it through field-style testing, iterating the flow twice based on where inspectors got stuck.",
    outcome:
      "Inspection time dropped 25% and follow-up inspections fell 40% — directly attributable to the redesigned capture flow catching bad photos before they reached the model. The MVP shipped two weeks ahead of schedule.",
    gallery: ["", "", ""],
  },
  {
    slug: "griffin365",
    index: "03",
    client: "GRIFFIN365",
    company: "Lancaster School District, CA (USA)",
    industry: "EdTech · GovTech",
    role: "Discovery Lead & Alert-Priority Design",
    year: "2022",
    description:
      "An AI security and PPE monitoring dashboard replacing manual camera-watching across 25+ schools with a single, prioritised live compliance view.",
    thumbnail: "",
    heroImage: "",
    services: ["Multi-Site Discovery Sessions", "Alert-Priority Logic", "Dashboard IA & Escalation Design"],
    metrics: [
      { value: "25+", label: "SCHOOLS ON ONE LIVE COMPLIANCE VIEW" },
      { value: "3", label: "ESCALATION STATES: ROUTINE → FLAGGED → URGENT" },
    ],
    problem:
      "Safety officers across 25+ schools needed a single real-time view of compliance and threat risk, but were manually watching individual camera feeds with no way to tell an urgent event from routine noise.",
    approach:
      "I personally ran discovery sessions across all 25+ institutions to understand how differently each site's safety team worked — some had one officer covering multiple buildings, others a dedicated security desk. I designed the dashboard's information architecture around that reality, defined the alert-priority logic myself — the specific rules for urgent vs. routine, and surfacing order — and designed the live monitoring layout, alert detail view, and escalation states (routine → flagged → urgent) mapped directly to how an officer should respond.",
    outcome:
      "Gave safety officers a single live compliance view across the district, replacing manual camera-watching with automated, prioritised alerting that surfaced the highest-risk events first.",
    gallery: ["", "", ""],
  },
  {
    slug: "stretchline",
    index: "04",
    client: "STRETCHLINE",
    company: "Stretchline — Manufacturing",
    industry: "Manufacturing SaaS · ERP/CRM Integration",
    role: "End-to-End Design & Data Architecture",
    year: "2022",
    description:
      "An AI-assisted digital catalogue unifying ERP and CRM product data into one web platform, built around how sales reps actually search.",
    thumbnail: "",
    heroImage: "",
    services: ["ERP/CRM Data Architecture", "Search & Filtering UX", "Inline AI Recommendations"],
    metrics: [
      { value: "20%", label: "LIFT IN SAMPLE-REQUEST CONVERSIONS" },
      { value: "30%", label: "IMPROVEMENT IN DATA ACCURACY" },
      { value: "15%", label: "FASTER ORDER PROCESSING" },
    ],
    problem:
      "Manual inventory lookups and physical sampling requests slowed down quoting, and inconsistent product data across sales channels meant different reps were quoting different specs for the same item.",
    approach:
      "I owned the end-to-end design and data architecture decisions connecting ERP and CRM data sources into one web catalogue interface. I spent time understanding how sales reps actually searched — by fabric property and use-case, not by SKU — and designed the browsing, filtering, and sample-request flow around that behaviour. I made the call to surface AI-assisted product recommendations inline in search results rather than as a separate feature, keeping reps in one flow instead of switching tools mid-quote.",
    outcome:
      "Lifted sample-request conversions 20%, data accuracy 30%, and cut order processing time 15%.",
    gallery: ["", "", ""],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  const nextIndex = (currentIndex + 1) % projects.length;
  return projects[nextIndex];
}
