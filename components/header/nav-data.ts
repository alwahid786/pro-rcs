import { industriesContent } from "@/components/landing-page/industries/data";
import { servicesContent } from "@/components/landing-page/services/data";

export type NavItem = {
  label: string;
  href: string;
  /** Sub-links: a dropdown in the header, a column in the footer. */
  children?: NavItem[];
};

// Page links use routes; "#contact" scrolls to the contact section (on every page).
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: servicesContent.services.map(({ id, title }) => ({ label: title, href: `/services#${id}` })),
  },
  {
    label: "Industries",
    href: "/industries",
    children: industriesContent.industries.map(({ id, title }) => ({ label: title, href: `/industries#${id}` })),
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

export const navCta: NavItem = { label: "Book a Consultation", href: "#contact" };

export const navSignIn: NavItem = { label: "Sign in", href: "/auth/signin" };
