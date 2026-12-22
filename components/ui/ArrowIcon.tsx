import { cn } from "@/lib/utils";

/** Right arrow for "View all" style links; nudges right when its group (the button) is hovered. */
const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1", className)}
  >
    <path d="M3 10h14M11 4l6 6-6 6" />
  </svg>
);

export default ArrowIcon;
