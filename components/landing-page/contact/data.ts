export type ContactDetailType = "phone" | "email" | "address";

export type ContactDetail = {
  type: ContactDetailType;
  value: string;
  href?: string;
};

export const contactSectionContent = {
  badge: "Franchise readiness call",
  heading: "Find out in 30 minutes if your concept is ready to franchise.",
  description: "Tell us about your restaurant. We'll tell you honestly what's in place, what's missing, and what it takes.",
  details: [
    { type: "phone", value: "313-960-0888", href: "tel:+13139600888" },
    { type: "email", value: "info@prorcs.com", href: "mailto:info@prorcs.com" },
    { type: "address", value: "330 Town Center Dr, Suite 535, Dearborn, MI 48126" },
  ] satisfies ContactDetail[],
  form: {
    fullName: "Full name",
    brand: "Restaurant / brand",
    email: "Email",
    phone: "Phone",
    locations: { label: "Locations today", options: ["1", "2 to 3", "4 to 10", "11 to 25", "25+"] },
    market: { label: "Where do you want to grow?", options: ["United States", "Canada", "GCC", "Multiple markets"] },
    message: "What are you trying to solve?",
    submit: "Book my readiness call",
    submitting: "Sending…",
  },
};
