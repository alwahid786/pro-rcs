export type HowItWorksStepContent = {
  title: string;
  description: string;
  deliverable: string;
};

export const howItWorksContent = {
  badge: "How it works",
  heading: "From one successful location to a franchise network.",
  deliverablePrefix: "You get:",
  steps: [
    {
      title: "Assess",
      description: "We study your operations, numbers, brand and market to answer one question: can this concept be replicated profitably?",
      deliverable: "Readiness report & roadmap",
    },
    {
      title: "Build",
      description: "We create the franchise system — model, manuals, menu standards, supply agreements, and legal documents with partner counsel.",
      deliverable: "A complete franchise system",
    },
    {
      title: "Launch",
      description: "We help recruit and qualify franchisees, select sites, and guide build-out and training for the first units.",
      deliverable: "First franchised locations open",
    },
    {
      title: "Scale",
      description: "We monitor performance across the network and refine operations, supply and strategy as you grow.",
      deliverable: "Ongoing support & QC",
    },
  ] satisfies HowItWorksStepContent[],
  banner: {
    eyebrow: "Stage 4 runs on our own software",
    text: "QC Advanced puts every location on the same photo-verified checklists — one dashboard shows which units are slipping.",
    button: { label: "See QC Advanced →", href: "https://qcadvanced.com/" },
  },
};
