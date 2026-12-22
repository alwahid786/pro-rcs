import type { MulticolorHeading } from "@/components/ui/Heading";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqSectionContent = {
  badge: "Straight answers",
  heading: { prefix: "Questions owners ask", highlight: "before", suffix: "franchising." } satisfies MulticolorHeading,
  items: [
    {
      question: "How do I know if my restaurant is ready to franchise?",
      answer:
        "Usually it means consistent profitability, a concept that doesn't depend on you personally, and demand from people who want to open one. Our readiness assessment tells you where you stand and what is missing.",
    },
    {
      question: "Do you write the FDD?",
      answer:
        "We coordinate it. Your Franchise Disclosure Document and agreements are prepared with franchise attorneys in our network, and we supply the operational and financial inputs they need.",
    },
    {
      question: "Do you only work with franchise brands?",
      answer:
        "No. We also help single and multi unit operators fix operations, menu costing and supply chain, often the groundwork before franchising.",
    },
    {
      question: "Can you help us expand internationally?",
      answer:
        "Yes. We work with brands in the United States, Canada and the GCC, including market feasibility, sourcing, legal setup and site selection.",
    },
    {
      question: "Do you stay involved after launch?",
      answer:
        "Yes. Ongoing support covers performance monitoring, quality control on QC Advanced, and continuous refinement across your network.",
    },
  ] satisfies FaqItem[],
};
