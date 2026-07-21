import type { BlogPost } from "@/lib/types";

export const blogCopy = {
  eyebrowIndex: "10",
  eyebrowLabel: "BLOG",
  heading: "DESIGN NOTES.",
  subheading: "I share ideas, lessons, and practical insights from my work.",
};

export const blogPosts: BlogPost[] = [
  {
    date: "JUN 24, 2026",
    category: "DESIGN",
    title: "What Makes A Product Project Run Smoothly",
    excerpt: "A simple look at how clear structure, focused feedback, and the right process keep momentum.",
  },
  {
    date: "MAY 30, 2026",
    category: "DESIGN",
    title: "How Visual Direction Shapes A Stronger Product",
    excerpt: "Why typography, imagery, spacing, and color direction matter more than they get credit for.",
  },
  {
    date: "APR 12, 2026",
    category: "PROCESS",
    title: "Small Details That Make Products Feel Premium",
    excerpt: "Spacing, rhythm, motion, and interface details that decide whether a product feels considered.",
  },
];
