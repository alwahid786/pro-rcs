export type ReadinessStatus = "ready" | "needs-work" | "missing";

export type ReadinessRow = {
  label: string;
  status: ReadinessStatus;
};

export const heroContent = {
  badge: "Franchise development · U.S. · Canada · GCC",
  heading: {
    prefix: "Your restaurant works. We make it",
    highlight: "franchisable.",
  },
  description: "RCS turns proven restaurant concepts into franchise systems — so location #20 runs exactly like location #1.",
  primaryButton: { label: "Check if you're franchise-ready →", href: "#contact" },
  secondaryButton: { label: "How it works", href: "#process" },
};

export const readinessReport = {
  eyebrow: "Franchise-readiness report",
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
