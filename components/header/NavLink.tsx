"use client";

import type { NavItem } from "@/components/header/nav-data";
import ScrollLink from "@/components/ui/ScrollLink";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  item: NavItem;
  className?: string;
  /** Classes added when this link is the current page. */
  activeClassName?: string;
  onClick?: () => void;
};

/** Header link: "#section" scrolls in page, anything else is a route that highlights when active. */
const NavLink = ({ item, className, activeClassName, onClick }: NavLinkProps) => {
  const pathname = usePathname();

  if (item.href.startsWith("#")) {
    return (
      <ScrollLink href={item.href} onClick={onClick} className={className}>
        {item.label}
      </ScrollLink>
    );
  }

  const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  return (
    <Link href={item.href} onClick={onClick} aria-current={isActive ? "page" : undefined} className={cn(className, isActive && activeClassName)}>
      {item.label}
    </Link>
  );
};

export default NavLink;
