export type FaqItem = {
  question: string;
  answer: string;
};

// Answers are drafts (the design only shows questions) — confirm with the client.
export const faqSectionContent = {
  badge: "Straight answers",
  heading: "Questions owners ask before franchising.",
  items: [
    {
      question: "How do I know if my restaurant is ready to franchise?",
      answer:
        "Start with a readiness assessment. We review unit economics, how well your operations are documented, brand protection and supply — then tell you plainly what's in place, what's missing, and what it takes.",
    },
    {
      question: "Do you write the FDD?",
      answer:
        "We build everything that goes into it — the franchise model, financials, manuals and operating standards — and prepare the FDD and franchise agreement together with licensed franchise attorneys from our partner network.",
    },
    {
      question: "Do you only work with franchise brands?",
      answer:
        "No. Many clients are independent restaurants with one to three locations, and we help multi-unit operators standardize whether or not they ever franchise.",
    },
    {
      question: "Can you help us expand internationally?",
      answer:
        "Yes. We take U.S. brands into Canada and the GCC, and GCC brands into North America — feasibility, legal setup, sourcing and site selection.",
    },
    {
      question: "Do you stay involved after launch?",
      answer:
        "Yes. In the Scale stage we monitor performance across your network with QC Advanced and keep refining operations, supply and strategy as you grow.",
    },
  ] satisfies FaqItem[],
};
