"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type ScrollLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * In-page link ("#section") that scrolls smoothly without adding the hash to the URL.
 * Modified clicks (new tab, etc.) keep the browser's default behaviour.
 */
const ScrollLink = ({ href, onClick, children, ...props }: ScrollLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    // only in-page links; anything else navigates normally
    if (!href.startsWith("#")) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const id = href.slice(1);
    // "#" = placeholder link, "#top" = page top
    if (!id) return;
    const target = id === "top" ? null : document.getElementById(id);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    if (target) target.scrollIntoView({ behavior, block: "start" });
    else window.scrollTo({ top: 0, behavior });
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default ScrollLink;
