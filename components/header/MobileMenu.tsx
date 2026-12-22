"use client";

import { navCta, navItems, navSignIn } from "@/components/header/nav-data";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import NavLink from "@/components/header/NavLink";
import { ChevronIcon } from "@/components/header/NavDropdown";
import PageLink from "@/components/ui/PageLink";
import { useState } from "react";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      className={cn(
        "overflow-hidden border-t border-white/10 bg-ink transition-[max-height,opacity] duration-300 md:hidden",
        isOpen ? "max-h-[calc(100svh-4.5rem)] overflow-y-auto opacity-100" : "pointer-events-none max-h-0 opacity-0",
      )}
    >
      <ul className="container flex flex-col py-3">
        {navItems.map((item) => (
          <li key={item.href}>
            <div className="flex items-center justify-between gap-4">
              <NavLink item={item} onClick={onClose} className="block flex-1 py-3 font-sans text-[17px] font-medium text-white/85 hover:text-white" activeClassName="text-primary" />
              {item.children && (
                <button
                  type="button"
                  aria-label={`${expanded === item.href ? "Hide" : "Show"} ${item.label} links`}
                  aria-expanded={expanded === item.href}
                  aria-controls={`mobile-sub-${item.label}`}
                  onClick={() => setExpanded((current) => (current === item.href ? null : item.href))}
                  className="grid size-11 place-items-center text-white/70"
                >
                  <ChevronIcon className={cn("size-3.5", expanded === item.href && "rotate-180")} />
                </button>
              )}
            </div>
            {item.children && expanded === item.href && (
              <ul id={`mobile-sub-${item.label}`} className="mb-2 border-l border-white/15 pl-4">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <PageLink link={child} onClick={onClose} className="block py-2.5 font-sans text-[15px] text-white/70 hover:text-primary" />
                  </li>
                ))}
              </ul>
            )}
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
