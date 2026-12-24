import type { MulticolorHeading } from "@/components/ui/Heading";
import type { LineIconName } from "@/components/ui/LineIcon";

export type HowItWorksStepContent = {
  icon: LineIconName;
  title: string;
  description: string;
  deliverable: string;
};

export const howItWorksContent = {
  badge: "How it works",
  heading: { prefix: "From one successful location to a", highlight: "franchise network." } satisfies MulticolorHeading,
  description: "We don't just advise, we build systems and bring the right partners together to help restaurant businesses scale.",
  deliverablePrefix: "You get:",
  steps: [
    {
      icon: "search",
      title: "Discovery",
      description: "We start with a call about your restaurant: where you are today, what you want to solve, and where you want to grow.",
      deliverable: "Consultation call",
    },
    {
      icon: "clipboard",
      title: "Assessment",
      description: "We study your operations, numbers, brand and market to answer one question: can this concept be replicated profitably?",
      deliverable: "Readiness report & roadmap",
    },
    {
      icon: "layers",
      title: "Implementation",
      description: "We create the system, from model and manuals to menu standards and supply agreements, then guide sites, build out and training.",
      deliverable: "A complete franchise system",
    },
    {
      icon: "trending",
      title: "Optimization",
      description: "We monitor performance across the network and refine operations, supply and strategy as you grow.",
      deliverable: "Ongoing support & QC",
    },
  ] satisfies HowItWorksStepContent[],
  banner: {
    eyebrow: "Stage 4 runs on our own software",
    text: "QC Advanced puts every location on the same photo verified checklists one dashboard shows which units are slipping.",
    button: { label: "See QC Advanced →", href: "https://qcadvanced.com/" },
  },
};
