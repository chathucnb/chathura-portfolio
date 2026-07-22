import type { NavLink } from "@/lib/types";

export const site = {
  brand: "CHATHURA",
  brandSuffix: ".",
  fullName: "Chathura Bandara",
  role: "Senior Product Designer & UX Architect",
  shortRole: "Product Designer & UX Architect",
  roleLong: "Senior Product Designer & UX Architect · Design Systems at Scale",
  location: "Dubai, UAE",
  tagline: "I architect systems, not just screens.",
  subTagline:
    "8+ years designing FinTech, enterprise, and regulated platforms — from discovery to engineering-ready hand-off.",
  email: "chathucnb@gmail.com",
  phone: "+971 55 209 8807",
  copyright: "©2021–2026",
  availability: "OPEN TO WORK",
  headerCta: "LET'S CONNECT",
  resumeHref: "/resume/Chathura-Bandara-Resume.pdf",
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/chathura-bandara-ba6369159/" }],
  timezone: "Asia/Dubai",
} as const;

export const navLinks: NavLink[] = [
  { label: "Mission", href: "/#mission" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Connect", href: "/#connect" },
  { label: "Engagement", href: "/#engagement" },
  { label: "FAQ", href: "/#faq" },
];
