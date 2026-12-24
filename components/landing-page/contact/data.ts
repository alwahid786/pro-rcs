import type { MulticolorHeading } from "@/components/ui/Heading";
import { servicesContent } from "@/components/landing-page/services/data";

export type ContactDetailType = "phone" | "email" | "address";

export type ContactDetail = {
  type: ContactDetailType;
  value: string;
  href?: string;
};

export const contactSectionContent = {
  badge: "Franchise readiness call",
  heading: { prefix: "Ready to scale your restaurant or franchise", highlight: "with confidence?" } satisfies MulticolorHeading,
  description: "Tell us about your restaurant. We'll tell you honestly what's in place, what's missing, and what it takes.",
  details: [
    { type: "phone", value: "313-960-0888", href: "tel:+13139600888" },
    { type: "email", value: "info@prorcs.com", href: "mailto:info@prorcs.com" },
    {
      type: "address",
      value: "330 Town Center Dr, Suite 535, Dearborn, MI 48126",
      href: "https://www.google.com/maps/search/?api=1&query=330+Town+Center+Dr+Suite+535+Dearborn+MI+48126",
    },
  ] satisfies ContactDetail[],
  form: {
    title: "Tell us about your restaurant",
    subtitle: "Takes about 2 minutes.",
    fullName: "Full name",
    brand: "Restaurant / brand",
    email: "Email",
    phone: "Phone",
    locations: { label: "Locations", options: ["1", "2 to 3", "4 to 10", "10+"] },
    market: { label: "Grow in", options: ["United States", "Canada", "GCC", "More than one market"] },
    services: { label: "Services you need", options: servicesContent.services.map(({ title }) => title) },
    message: "What are you trying to solve?",
    submit: "Send Request",
    submitting: "Sending…",
  },
};
