export type ServiceCardContent = {
  title: string;
  inHouse: boolean;
  summary: string;
  items: string[];
};

export const whatWeBuildContent = {
  badge: "What we build",
  heading: "Everything a franchisee needs to run your restaurant — without you in the kitchen.",
  description:
    "Our consultants and master chefs build it in-house. Franchise attorneys, auditors, architects and distributors join from our partner network — managed by us.",
  legend: { inHouse: "In-house", partners: "With partners" },
  services: [
    {
      title: "Concept & Strategy",
      inHouse: true,
      summary: "Decide whether, where and how to franchise — before you spend on it.",
      items: ["Franchise-readiness assessment", "Franchise model & financial projections", "Market feasibility studies", "Site selection & territory planning"],
    },
    {
      title: "Brand & Menu",
      inHouse: true,
      summary: "A brand and menu that taste and look the same in every city.",
      items: ["Brand identity & trademark registration", "Menu engineering with master chefs", "Recipe standardization & food costing", "Franchise marketing & recruitment"],
    },
    {
      title: "Operations & Systems",
      inHouse: true,
      summary: "The playbook a franchisee follows to run your restaurant.",
      items: ["Operations manuals & SOPs", "Franchisee & staff training programs", "Quality control systems", "POS, CRM & performance tracking"],
    },
    {
      title: "Supply Chain",
      inHouse: true,
      summary: "Consistent ingredients at better prices, at any scale.",
      items: ["Vendor sourcing & negotiation", "Master supply agreements", "Distribution & logistics planning", "Contract renegotiation"],
    },
    {
      title: "Build-out",
      inHouse: false,
      summary: "Getting new units designed and opened right.",
      items: ["Licensed architects & interior designers", "General contractor selection", "Kitchen design & equipment", "Real estate broker network"],
    },
    {
      title: "Legal & Compliance",
      inHouse: false,
      summary: "Coordinated with franchise attorneys and auditors.",
      items: ["FDD preparation", "Franchise agreements", "Compliance & audits", "Local & international standards"],
    },
  ] satisfies ServiceCardContent[],
};
