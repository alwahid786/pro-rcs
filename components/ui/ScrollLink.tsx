"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

/** Fired before scrolling to "#id". A listener that calls preventDefault() handles the scroll itself (e.g. opens a tab first). */
export const ANCHOR_NAVIGATE_EVENT = "anchor-navigate";
export type AnchorNavigateEvent = CustomEvent<{ id: string }>;

const FLASH_MS = 1800;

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
    const handled = !window.dispatchEvent(new CustomEvent(ANCHOR_NAVIGATE_EVENT, { detail: { id }, cancelable: true }));
    if (handled) return;
    const target = id === "top" ? null : document.getElementById(id);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    if (!target) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    target.scrollIntoView({ behavior, block: "start" });
    // mark the target for a moment so the eye lands on it (style with data-[targeted]:)
    target.setAttribute("data-targeted", "");
    window.setTimeout(() => target.removeAttribute("data-targeted"), FLASH_MS);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default ScrollLink;
