import { navItems, type NavItem } from "@/components/header/nav-data";

export type FooterLink = NavItem;

// "/page#id" links work from every page and scroll in place when already on that page.
export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const footerContent = {
  about: "PRO RCS turns proven restaurant concepts into franchise systems across the U.S., Canada and GCC, so location #20 runs exactly like location #1.",
  copyright: `© ${new Date().getFullYear()} PRO RCS · Restaurant Consulting Services, LLC`,
};

export const footerColumns: FooterColumn[] = [
  // same sub-links as the header dropdowns
  ...navItems.filter((item) => item.children).map((item) => ({ title: item.label, links: item.children ?? [] })),
  { title: "Pages", links: navItems.map(({ label, href }) => ({ label, href })) },
  {
    title: "Quick links",
    links: [
      { label: "How it works", href: "/#process" },
      { label: "Case studies", href: "/#results" },
      { label: "FAQs", href: "/#faq" },
      { label: "Book a Consultation", href: "#contact" },
    ],
  },
];

export const footerLegalLinks: FooterLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/restaurant-consulting-services-llc" },
];
