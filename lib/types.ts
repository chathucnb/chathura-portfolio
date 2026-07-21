export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  index: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  index: string;
  client: string;
  company: string;
  industry: string;
  role: string;
  year: string;
  description: string;
  thumbnail: string;
  heroImage: string;
  services: string[];
  metrics: ProjectMetric[];
  problem: string;
  approach: string;
  outcome: string;
  gallery: string[];
}

export interface Service {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  stage: string;
  title: string;
  description: string;
}

export interface CaseStudySpotlight {
  quote: string;
  attributionName: string;
  attributionTitle: string;
  stats: Stat[];
}

export interface EngagementModel {
  name: string;
  description: string;
  features: string[];
  cta: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  date: string;
  category: string;
  title: string;
  excerpt: string;
}
