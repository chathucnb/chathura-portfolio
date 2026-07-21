export const industriesCopy = {
  eyebrowIndex: "02",
  eyebrowLabel: "INDUSTRIES",
  heading: "WHERE I'VE WORKED.",
  subheading: "8+ years across regulated, technical, and consumer platforms — real domain depth, not surface-level exposure.",
};

export interface Industry {
  index: string;
  name: string;
}

export const industries: Industry[] = [
  { index: "01", name: "AI" },
  { index: "02", name: "FinTech" },
  { index: "03", name: "SaaS" },
  { index: "04", name: "Treasury & Transaction Platforms" },
  { index: "05", name: "Banking & Financial Services" },
  { index: "06", name: "PropTech" },
  { index: "07", name: "GovTech" },
  { index: "08", name: "Government" },
  { index: "09", name: "EdTech" },
  { index: "10", name: "Healthcare" },
  { index: "11", name: "Security & Compliance" },
  { index: "12", name: "Manufacturing SaaS" },
  { index: "13", name: "Gaming & Behavioural Analytics" },
];
