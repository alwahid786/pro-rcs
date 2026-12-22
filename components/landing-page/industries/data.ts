import type { MulticolorHeading } from "@/components/ui/Heading";
import type { LineIconName } from "@/components/ui/LineIcon";

export type IndustryContent = {
  /** Anchor id, used by footer links. */
  id: string;
  title: string;
  icon: LineIconName;
  description: string;
  /** Focus areas, shown as tags on the Industries page. */
  tags: string[];
};

export const industriesContent = {
  badge: "Industries we serve",
  heading: { prefix: "Every kind of", highlight: "food business." } satisfies MulticolorHeading,
  description: "We build the structure, processes, and partnerships that keep your operations efficient, compliant, and profitable.",
  viewAll: { label: "View all industries", href: "/industries" },
  industries: [
    {
      id: "full-service",
      icon: "utensils",
      title: "Full-Service Restaurants",
      description:
        "PRO RCS partners with full-service restaurants to develop distinctive concepts, enhance operational performance, and drive sustainable growth. We go beyond traditional consulting, integrating franchise expansion strategy, menu engineering, recipe development, brand positioning, and supply chain optimization. Whether launching a new concept or scaling an existing brand, our tailored strategies help restaurants stand out in a highly competitive market.",
      tags: ["Franchise expansion strategy", "Menu engineering", "Recipe development", "Brand positioning", "Supply chain optimization"],
    },
    {
      id: "qsr",
      icon: "burger",
      title: "Quick Service Restaurants (QSR)",
      description:
        "We help QSR operators maximize efficiency, boost profitability, and deliver exceptional guest experiences. Our team specializes in streamlining operations, implementing advanced POS and technology solutions, and developing data-driven marketing strategies. We also offer franchise development support, training, and performance optimization, ensuring scalable and repeatable growth models for multi-location operations.",
      tags: ["Streamlined operations", "POS and technology solutions", "Data driven marketing", "Franchise development support", "Training and performance optimization"],
    },
    {
      id: "cafes",
      icon: "cup",
      title: "Cafes and Bakeries",
      description:
        "PRO RCS works closely with cafes and bakeries to craft memorable guest experiences and operational excellence. Our expertise spans concept development, menu innovation, brand strategy, and supply chain management for sourcing premium ingredients efficiently. We help operators modernize their systems, improve profitability, and build strong brands that resonate with their communities.",
      tags: ["Concept development", "Menu innovation", "Brand strategy", "Supply chain management"],
    },
    {
      id: "catering",
      icon: "cloche",
      title: "Catering and Events",
      description:
        "We support catering and event businesses with strategic growth plans, operational streamlining, and brand differentiation. Our experts identify new revenue streams, optimize pricing and service models, and implement supply chain and logistics best practices. We focus on maximizing efficiency while elevating client and guest experiences.",
      tags: ["Strategic growth plans", "New revenue streams", "Pricing and service models", "Supply chain and logistics"],
    },
    {
      id: "food-trucks",
      icon: "truck",
      title: "Food Trucks and Pop-Ups",
      description:
        "PRO RCS helps mobile food operators and pop-up concepts thrive by turning creative ideas into scalable businesses. We provide concept development, menu and operations optimization, branding and marketing strategy, and franchise readiness consulting for those ready to grow beyond one location. With a strong focus on cost control and supply chain solutions, we set businesses up for sustainable success.",
      tags: ["Concept development", "Menu and operations optimization", "Branding and marketing", "Franchise readiness consulting", "Cost control"],
    },
  ] satisfies IndustryContent[],
  reach: {
    lead: "PRO RCS is currently working with clients across",
    markets: ["United States", "Canada", "GCC"],
  },
};
