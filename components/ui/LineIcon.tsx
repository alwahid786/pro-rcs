import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Stroke icons from the design, drawn on a 24px grid. */
const ICONS = {
  chart: <path d="M3 21h18M6 17v-4M12 17V9M18 17V4" />,
  truck: (
    <>
      <path d="M5 17H2V6h12v11H9M14 10h4l4 3.5V17h-2M14 17h2" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="18" cy="17.5" r="2" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
    </>
  ),
  cloche: (
    <>
      <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 11V9" />
      <circle cx="12" cy="7.5" r="1.5" />
    </>
  ),
  pie: (
    <>
      <path d="M11 4a9 9 0 1 0 9 9h-9z" />
      <path d="M15 3a7 7 0 0 1 6 6h-6z" />
    </>
  ),
  megaphone: <path d="M3 10v4h4l8 4V6l-8 4zM18.5 9a4.5 4.5 0 0 1 0 6M7 14l1.5 5.5h2.5L9.5 15" />,
  book: <path d="M12 6v14M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM6 9h3M6 13h3M15 9h3M15 13h3" />,
  terminal: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8.5 7h7v3h-7zM9 14h.01M12 14h.01M15 14h.01M9 17.5h.01M12 17.5h.01M15 17.5h.01" />
    </>
  ),
  document: <path d="M14 3H5v18h14V8zM14 3v5h5M8.5 14.5l2.5 2.5 4.5-4.5" />,
  utensils: <path d="M7 3v7a2.5 2.5 0 0 1-5 0V3M4.5 3v18M18 21V3c-3 1-4 5-4 10h4" />,
  burger: <path d="M4 10a8 6 0 0 1 16 0zM3 13.5h18M4 17h16v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" />,
  cup: <path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2.5M12.5 3v2.5" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-4.8-4.8" />
    </>
  ),
  clipboard: <path d="M9 3.5h6v3H9zM9 5H6v16h12V5h-3M9 13.5l2 2 4-4" />,
  layers: <path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5" />,
  trending: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type LineIconName = keyof typeof ICONS;

type LineIconProps = {
  name: LineIconName;
  /** "tile" = saffron rounded square around the icon (design's service icon). */
  variant?: "plain" | "tile";
  className?: string;
};

const LineIcon = ({ name, variant = "tile", className }: LineIconProps) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("block shrink-0", variant === "tile" && "size-14 rounded-2xl bg-primary p-3.5 text-ink", className)}
  >
    {ICONS[name]}
  </svg>
);

export default LineIcon;
