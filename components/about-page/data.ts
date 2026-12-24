import type { MulticolorHeading } from "@/components/ui/Heading";
import type { LineIconName } from "@/components/ui/LineIcon";
import { industriesContent } from "@/components/landing-page/industries/data";
import { trackRecordContent } from "@/components/landing-page/track-record/data";

export type TitledText = { title: string; paragraphs: string[]; icon?: LineIconName };

export const aboutPageHero = {
  badge: "About PRO RCS",
  heading: { prefix: "About", highlight: "Us!" } satisfies MulticolorHeading,
  lead: "We specialize in restaurant concept creation, menu generation, and a range of other services to help you achieve success in the highly competitive food and hospitality industry.",
  links: [
    { label: "Company History", href: "#company-history" },
    { label: "Mission and Vision", href: "#mission" },
    { label: "Core Values", href: "#core-values" },
    { label: "We are Certified Experts", href: "#experts" },
  ],
};

export const historyContent = {
  badge: "Who we are",
  heading: { prefix: "Company", highlight: "History" } satisfies MulticolorHeading,
  note: "PRO RCS was founded by a team of seasoned restaurant professionals with a passion for helping others succeed in the food and hospitality industry.",
  intro:
    "Over the years, we have worked with a wide range of clients, from small independent restaurants to large multi-unit chains, and have developed a reputation for delivering customized solutions that drive results.",
  strengths: ["Innovative Ideas", "Professional Assistance", "Financial Advisory"],
  paragraphs: [
    "We don't just advise, we build systems and bring the right partners together to help restaurant businesses scale.",
    // client document, About page update
    "We also support franchise growth beyond development by helping clients structure and execute their franchise sales strategy, ensuring they attract and onboard the right partners for long term success.",
  ],
  stats: trackRecordContent.stats,
};

export const missionContent = {
  badge: "Thinking",
  heading: { prefix: "Mission and", highlight: "Vision" } satisfies MulticolorHeading,
  items: [
    {
      icon: "target",
      title: "Mission",
      paragraphs: [
        "We believe every restaurant and franchise has the potential to thrive. Our mission is to empower our clients to achieve lasting success through innovative strategies in franchise and business development, operational excellence, and supply chain management. By leveraging deep industry expertise and data driven insights, we help restaurants strengthen their foundations, scale effectively, and reach their full potential.",
      ],
    },
    {
      icon: "eye",
      title: "Vision",
      paragraphs: [
        "To become the nation's leading restaurant consulting firm, recognized for our unwavering commitment to helping franchises and independent restaurants grow strategically and sustainably.",
        "We aim to be the trusted partner for restaurant operators of every type and size, providing them with the expertise, tools, and resources they need to optimize their supply chain, expand their brand through smart franchising, and thrive in today's fast evolving food and hospitality industry.",
      ],
    },
    {
      icon: "people",
      title: "How We Can Help",
      paragraphs: [
        "At PRO RCS, we understand that every brand and concept is unique. That's why we tailor our franchise development and business growth strategies to meet each client's specific goals. Whether you're launching your first franchise location or expanding into new markets, our team provides end to end support to help you grow with confidence and scale successfully.",
        "Contact us today to learn how we can help turn your vision into a thriving franchise brand.",
      ],
    },
  ] satisfies TitledText[],
  cta: { label: "Contact Us", href: "#contact" },
};

export const valuesContent = {
  badge: "The foundation of success",
  heading: "Core Values",
  values: [
    {
      title: "Integrity",
      description: "We believe in conducting our business with the utmost integrity and honesty, and treating our clients with the respect and professionalism they deserve.",
    },
    {
      title: "Innovation",
      description: "We are committed to staying at the forefront of the industry and continuously seeking out innovative solutions to help our clients succeed.",
    },
    {
      title: "Collaboration",
      description: "We believe in working closely with our clients and collaborating with them every step of the way to achieve their goals.",
    },
    { title: "Results driven", description: "We are results driven and focused on delivering measurable outcomes that drive our clients' success." },
    { title: "Passion", description: "We are passionate about what we do and are dedicated to helping our clients achieve their full potential." },
    {
      title: "Continuous learning",
      description: "We believe in continuous learning and staying up to date with the latest trends and technologies in the food and hospitality industry.",
    },
  ],
};

export const expertsContent = {
  badge: "Achievement",
  heading: { prefix: "We are", highlight: "Certified", suffix: "Experts" } satisfies MulticolorHeading,
  paragraphs: [
    "At PRO RCS, our commitment to quality and results defines everything we do. Over the past two years, we've proudly developed and launched more than 250 franchised units, partnering with clients to build scalable and successful restaurant brands across multiple markets.",
    "Our approach goes beyond consulting, we build long term partnerships based on trust, transparency, and shared goals. Our core values of excellence, integrity, innovation, and collaboration guide the way we work with our clients and shape the tailored solutions we create to help them achieve sustainable growth.",
    "We take pride in delivering measurable results, maintaining the highest standards of operational quality, and ensuring that every strategy is designed for long term success.",
  ],
};

export const reachContent = {
  badge: "Global reach",
  heading: { prefix: "Currently working with clients across", highlight: "three markets." } satisfies MulticolorHeading,
  markets: industriesContent.reach.markets,
};

export const askContent = [
  {
    title: "Unique & new business tips for our clients",
    description: "From strategy to launch, we provide end to end support to help you grow with confidence.",
    cta: { label: "Inquire Now", href: "#contact" },
  },
  {
    title: "To learn more about our restaurant consulting services and how we can help you succeed.",
    cta: { label: "Contact Us", href: "#contact" },
  },
];
