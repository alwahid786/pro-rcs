"use client";

import NavLink from "@/components/header/NavLink";
import type { NavItem } from "@/components/header/nav-data";
import PageLink from "@/components/ui/PageLink";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const ChevronIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={cn("size-3 shrink-0 transition-transform duration-200", className)}>
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

type NavDropdownProps = {
  item: NavItem & { children: NavItem[] };
  className?: string;
  activeClassName?: string;
};

/** Desktop nav link that opens its sub-links on hover, or on keyboard focus (focus-visible, so a mouse click doesn't hold it open). */
const NavDropdown = ({ item, className, activeClassName }: NavDropdownProps) => {
  // after a pick the menu closes, even though the mouse is still over it; it can open again once the mouse leaves
  const [dismissed, setDismissed] = useState(false);
  const close = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setDismissed(true);
    event.currentTarget.blur();
  };

  return (
    <div className="group relative" onMouseLeave={() => setDismissed(false)}>
      <div className="flex items-center gap-1.5">
        <NavLink item={item} className={className} activeClassName={activeClassName} />
        <ChevronIcon className={cn("text-white/60", !dismissed && "group-has-focus-visible:rotate-180 group-hover:rotate-180")} />
      </div>

      {/* pt bridges the gap so the menu stays open while the mouse moves down to it */}
      <div
        className={cn(
          "invisible absolute top-full left-1/2 z-10 -translate-x-1/2 translate-y-1 pt-5 opacity-0 transition-[opacity,translate,visibility] duration-200",
          !dismissed && "group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
        )}
      >
        <ul aria-label={item.label} className="w-max min-w-[17.5rem] rounded-2xl border border-white/10 bg-ink p-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.6)]">
          {item.children.map((child) => (
            <li key={child.href}>
              <PageLink
                link={child}
                onClick={close}
                className="block rounded-xl px-4 py-2.5 font-sans text-[15px] font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-primary focus-visible:bg-white/5 focus-visible:text-primary focus-visible:outline-none"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NavDropdown;
