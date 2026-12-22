export type ReadinessStatus = "ready" | "needs-work" | "missing";

export type ReadinessRow = {
  label: string;
  status: ReadinessStatus;
};

export const heroContent = {
  badge: "Franchise development · U.S. · Canada · GCC",
  heading: {
    prefix: "We Help Restaurant Businesses Scale with Strong Systems, Franchise Models, and",
    highlight: "Optimized Supply Chains",
  },
  description:
    "From startup to multi-location growth, we build the structure, processes, and partnerships that keep your operations efficient, compliant, and profitable.",
  primaryButton: { label: "Book a Consultation", href: "#contact" },
  secondaryButton: { label: "Get a Quote", href: "#contact" },
};

export const readinessReport = {
  eyebrow: "Franchise readiness report",
  title: "Your Brand · 3 locations",
  subtitle: "Sample report",
  score: 62,
  rows: [
    { label: "Unit economics", status: "ready" },
    { label: "Brand & trademark", status: "ready" },
    { label: "Recipes & food costing", status: "needs-work" },
    { label: "Supply agreements", status: "needs-work" },
    { label: "Operations manual & SOPs", status: "missing" },
    { label: "FDD & franchise agreement", status: "missing" },
  ] satisfies ReadinessRow[],
  footer: { text: "RCS builds what's missing.", meta: "4 gaps → 1 team" },
};
