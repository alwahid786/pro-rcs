"use client";

import { navCta, navItems, navSignIn } from "@/components/header/nav-data";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import ScrollLink from "@/components/ui/ScrollLink";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      className={cn(
        "overflow-hidden border-t border-white/10 bg-ink transition-[max-height,opacity] duration-300 md:hidden",
        isOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0",
      )}
    >
      <ul className="container flex flex-col py-3">
        {navItems.map((item) => (
          <li key={item.href}>
            <ScrollLink href={item.href} onClick={onClose} className="block py-3 font-sans text-[15px] font-medium text-white/85 hover:text-white">
              {item.label}
            </ScrollLink>
          </li>
        ))}
        <li className="pt-3 pb-2">
          <a href={navSignIn.href} className="mb-3 block py-3 text-center font-sans text-[15px] font-semibold text-primary">
            {navSignIn.label}
          </a>
          <Button href={navCta.href} onClick={onClose} className="w-full">
            {navCta.label}
          </Button>
        </li>
      </ul>
    </nav>
  );
};

export default MobileMenu;
