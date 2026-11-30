export type AudienceCardContent = {
  tag: string;
  quote: string;
  description: string;
  linkLabel: string;
};

export const whoWeHelpContent = {
  badge: "Who we help",
  heading: "Wherever you are between one restaurant and a franchise network.",
  cards: [
    {
      tag: "1 to 3 locations",
      quote: "“Customers keep asking if we franchise.”",
      description: "Your concept works, but it lives in your head and your kitchen. We assess whether it can be replicated, and what it takes.",
      linkLabel: "Franchise readiness assessment",
    },
    {
      tag: "Growing or franchising",
      quote: "“Every location feels like a different restaurant.”",
      description: "Quality, food cost and service drift as you add units. We standardize operations, menu and supply so the brand holds together.",
      linkLabel: "Systems, training & supply chain",
    },
    {
      tag: "Crossing borders",
      quote: "“We want to take the brand to a new country.”",
      description: "U.S. brands entering the GCC, GCC brands entering North America. Feasibility, legal setup, sourcing and site selection.",
      linkLabel: "Market entry: U.S. · Canada · GCC",
    },
  ] satisfies AudienceCardContent[],
};
