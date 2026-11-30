export type FooterLink = {
  label: string;
  href: string;
};

export const footerContent = {
  company: "Restaurant Consulting Services, LLC · Dearborn, Michigan",
  copyright: `© ${new Date().getFullYear()} PRO RCS`,
};

// "#" = page not built yet (Blog, Privacy, LinkedIn URL)
export const footerLinks: FooterLink[] = [
  { label: "Services", href: "#what-we-build" },
  { label: "Results", href: "#results" },
  { label: "Blog", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "LinkedIn", href: "#" },
];
