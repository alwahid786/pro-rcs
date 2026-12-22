import type { MulticolorHeading } from "@/components/ui/Heading";
import type { LineIconName } from "@/components/ui/LineIcon";

export type ServiceContent = {
  /** Anchor id: a link to "#id" opens this tab. */
  id: string;
  title: string;
  icon: LineIconName;
  summary: string;
  items: string[];
  /** Services page wording, where the client document gives one; falls back to summary/items. */
  page?: { summary: string; items: string[] };
  /** Optional closing line under the list. */
  note?: string;
};

export const servicesContent = {
  badge: "Our services",
  heading: { prefix: "We bring structure and", highlight: "the right partners", suffix: "to your growth." } satisfies MulticolorHeading,
  description:
    "At PRO RCS, we help restaurant owners and franchise operators build strong foundations for sustainable growth. We don't just advise, we implement systems and connect you with the right experts to execute.",
  viewAll: { label: "View all services", href: "/services" },
  services: [
    {
      id: "franchise-development",
      title: "Franchise Development & Sales",
      icon: "chart",
      summary: "We help you build and grow a successful franchise system, from structure to selling.",
      items: [
        "Franchise model development",
        "Operations manuals and SOPs",
        "Expansion strategy",
        "Brand consistency systems",
        "Franchise sales strategy and execution",
        "Lead generation and qualification for franchisees",
        "Collaboration with business and franchise lawyers for FDD drafting and legal structuring",
      ],
      page: {
        summary: "We help restaurant businesses transform into scalable franchise systems and support their growth through structured sales strategies.",
        items: [
          "Franchise structuring",
          "SOPs and operations manuals",
          "Expansion strategy",
          "Brand consistency systems",
          "Franchise sales strategy and execution",
          "Lead generation and qualification of franchisees",
          "Coordination with franchise lawyers for FDD drafting",
        ],
      },
    },
    {
      id: "supply-chain",
      title: "Supply Chain Management",
      icon: "truck",
      summary: "We optimize your supply chain to reduce costs, improve reliability, and strengthen vendor relationships.",
      items: [
        "Vendor sourcing and negotiation",
        "Cost optimization",
        "Inventory and logistics systems",
        "Logistics and distribution planning",
        "Master supply agreement structuring",
        "Contract renegotiation (pricing, terms and conditions)",
      ],
      note: "We don't just manage your supply chain, we help you negotiate better terms and protect your margins.",
    },
    {
      id: "operations",
      title: "Operations, Design & Build Support",
      icon: "people",
      summary: "We support your physical and operational growth end to end.",
      items: [
        "Quality control systems",
        "Process standardization",
        "Compliance support",
        "Risk management",
        "Access to architects and interior designers licensed across the U.S.",
        "Guidance in selecting the right general contractor (GC)",
        "Kitchen design and equipment selection to support operations and maintain optimal ticket times",
      ],
      note: "We design kitchens and select equipment with one goal in mind: speed, efficiency, and consistent execution at scale.",
    },
    {
      id: "culinary",
      title: "Culinary & Menu Development",
      icon: "cloche",
      summary: "We help you build a menu that is scalable and profitable.",
      items: [
        "Access to experienced master chefs",
        "Menu structuring for scalability",
        "Costing and profitability optimization",
        "Standardization for multi-location consistency",
      ],
    },
    {
      id: "market",
      title: "Market Strategy & Site Selection",
      icon: "pie",
      summary: "We help you make the right expansion decisions.",
      items: ["SEO analysis through national partners", "Market feasibility studies", "Site selection and location strategy"],
    },
  ] satisfies ServiceContent[],
};
