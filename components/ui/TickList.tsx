import { cn } from "@/lib/utils";

type TickListProps = {
  items: string[];
  /** "inverse" for dark backgrounds. */
  tone?: "default" | "inverse";
  className?: string;
};

/** Ruled list with a check mark on each row (design's "What we offer" list). */
const TickList = ({ items, tone = "default", className }: TickListProps) => (
  <ul className={cn("border-b", tone === "inverse" ? "border-white/15" : "border-[#dcdad1]", className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cn(
          "relative border-t py-4 pl-9.5 font-sans text-base leading-[1.45] font-medium sm:py-4.25 sm:text-[17px]",
          tone === "inverse" ? "border-white/15 text-white" : "border-[#dcdad1] text-ink",
        )}
      >
        <span aria-hidden className="absolute top-5.5 left-1 h-2 w-4 -rotate-45 border-b-3 border-l-3 border-[#d9940f] sm:top-6" />
        {item}
      </li>
    ))}
  </ul>
);

export default TickList;
