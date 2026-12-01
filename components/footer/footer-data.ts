export type FooterLink = {
  label: string;
  href: string;
};

export const footerContent = {
  company: "Restaurant Consulting Services, LLC · Dearborn, Michigan",
  copyright: `© ${new Date().getFullYear()} PRO RCS`,
};

export const footerLinks: FooterLink[] = [
  { label: "Services", href: "#what-we-build" },
  { label: "Results", href: "#results" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/restaurant-consulting-services-llc" },
];
