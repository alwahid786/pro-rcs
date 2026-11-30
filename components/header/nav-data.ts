export type NavItem = {
  label: string;
  href: string;
};

// In-page anchors each matches a section id on the homepage.
export const navItems: NavItem[] = [
  { label: "Who we help", href: "#who-we-help" },
  { label: "What we build", href: "#what-we-build" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
];

export const navCta: NavItem = { label: "Book a readiness call", href: "#contact" };

export const navSignIn: NavItem = { label: "Sign in", href: "/auth/signin" };
