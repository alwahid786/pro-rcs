import { industriesContent } from "@/components/landing-page/industries/data";

export const industriesPageHero = {
  badge: "Industries we serve",
  heading: industriesContent.heading,
  lead: "From startup to multi-location growth, we build the structure, processes, and partnerships that keep your operations efficient, compliant, and profitable.",
  links: industriesContent.industries.map(({ id, title }) => ({ label: title, href: `#${id}` })),
};

export type ServiceArea = { title: string; description: string };

export const serviceAreasContent = {
  areas: [
    {
      title: "Restaurant Consulting Services",
      description: "Concept development, operational optimization, franchise expansion strategy, menu engineering, and growth planning.",
    },
    {
      title: "Hospitality Services",
      description: "Guest experience enhancement, service excellence programs, brand building, and operational support tailored for hospitality businesses.",
    },
  ] satisfies ServiceArea[],
};
