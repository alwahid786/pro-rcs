import type { MulticolorHeading } from "@/components/ui/Heading";
import type { LineIconName } from "@/components/ui/LineIcon";
import { servicesContent } from "@/components/landing-page/services/data";

export type JourneyCard = { icon: LineIconName; title: string; description: string };
export type InfrastructureGroup = { title: string; items: string[] };

export const servicesPageHero = {
  badge: "Our services",
  heading: { prefix: "We bring structure and the right partners", highlight: "to your growth." } satisfies MulticolorHeading,
  lead: "From structure to selling, we implement systems and connect you with the right experts to execute.",
  links: servicesContent.services.map(({ id, title }) => ({ label: title, href: `#${id}` })),
};

export const offerLabel = "What we offer";

export const journeyContent = {
  badge: "Across the franchise journey",
  heading: { prefix: "From concept creation to", highlight: "expansion." } satisfies MulticolorHeading,
  cards: [
    {
      icon: "cloche",
      title: "Franchise Concept Development",
      description:
        "We work closely with clients to build unique, scalable franchise models designed to stand out in today's competitive marketplace, from concept creation to strategic expansion planning.",
    },
    {
      icon: "pie",
      title: "Market Analysis & Feasibility Studies",
      description:
        "Our team provides comprehensive market research and feasibility assessments to identify high potential territories, target audiences, and growth opportunities for franchise expansion.",
    },
    {
      icon: "chart",
      title: "Franchise Business Planning & Financial Modeling",
      description: "We develop robust business plans and financial projections that support investment readiness, funding opportunities, and long term franchise profitability.",
    },
    {
      icon: "megaphone",
      title: "Branding & Franchise Marketing",
      description: "We craft strong, memorable brands and growth driven marketing strategies that attract both customers and qualified franchise partners.",
    },
    {
      icon: "book",
      title: "Menu Engineering & Product Development",
      description: "We design operationally efficient and profitable menu strategies that align with brand identity and can be replicated across multiple franchise locations.",
    },
    {
      icon: "people",
      title: "Franchise Operations & Training Programs",
      description: "We provide comprehensive operational systems, manuals, and training programs to ensure consistency, efficiency, and quality across all franchise units.",
    },
    {
      icon: "truck",
      title: "Supplier & Vendor Network Development",
      description: "We help build and manage national and regional supply chains to support franchise scalability with cost effective, high quality products and services.",
    },
    {
      icon: "terminal",
      title: "Technology, POS & Operational Systems",
      description:
        "We implement technology built for franchising, including POS systems, CRM, and performance tracking tools, to optimize operations and enhance customer experience.",
    },
    {
      icon: "document",
      title: "Franchise Documentation & Compliance",
      description:
        "Through our network of legal and compliance partners, we assist with FDD preparation, franchise agreements, and operational compliance to meet local and international franchise standards.",
    },
  ] satisfies JourneyCard[],
};

export const infrastructureContent = {
  title: "Franchise Development & Support Infrastructure",
  description: "Everything your franchisees need to successfully launch, operate, and grow your brand in their territory.",
  groups: [
    {
      title: "Franchise Documentation & Legal Compliance",
      items: [
        "Registration and documentation to meet state and federal regulations",
        "Franchise Disclosure Document (FDD) preparation",
        "Franchise agreements and supporting contracts",
        "Territory mapping and exclusivity structure",
      ],
    },
    {
      title: "Operational Framework & Brand Standards",
      items: ["Comprehensive operations manuals", "Brand policies, procedures, and quality standards", "Defined franchise fee and royalty structures"],
    },
    {
      title: "Franchisee Training & Ongoing Support",
      items: [
        "Initial and ongoing training programs to ensure operational excellence",
        "Access to business development and operational support teams",
        "Local and national marketing strategies to drive growth",
      ],
    },
    {
      title: "Strategic Growth Enablement",
      items: ["Territory development planning", "Scalable infrastructure to support multi-unit growth", "Tools and resources to help franchisees build strong, profitable businesses"],
    },
  ] satisfies InfrastructureGroup[],
};
