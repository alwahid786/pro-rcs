"use client";

import ScrollLink from "@/components/ui/ScrollLink";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEventHandler } from "react";

export type PageLinkItem = { label: string; href: string };

type PageLinkProps = {
  link: PageLinkItem;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/** External links open in a new tab; "/page#id" scrolls in place when already on that page and navigates from others. */
const PageLink = ({ link, className, onClick }: PageLinkProps) => {
  const pathname = usePathname();
  const { label, href } = link;

  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {label}
      </a>
    );
  }

  // "#id", or "/page#id" while already on /page, scrolls in place
  const [path, hash] = href.split("#");
  const inPage = hash !== undefined && (path === "" || path === pathname) ? `#${hash}` : null;
  if (inPage) {
    return (
      <ScrollLink href={inPage} className={className} onClick={onClick}>
        {label}
      </ScrollLink>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {label}
    </Link>
  );
};

export default PageLink;
