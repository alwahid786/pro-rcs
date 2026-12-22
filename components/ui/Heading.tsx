import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p";

export type HeadingSize = "hero" | "section" | "compact" | "card" | "stat";
export type HeadingTone = "default" | "inverse";

/** Heading with one highlighted phrase: saffron text on dark, a saffron underline on light. */
export type MulticolorHeading = {
  prefix: string;
  highlight: string;
  suffix?: string;
};

type HeadingProps = Omit<HTMLAttributes<HTMLElement>, "as"> & {
  as?: HeadingTag;
  size?: HeadingSize;
  tone?: HeadingTone;
  multicolor?: MulticolorHeading;
  /** Overrides the highlight style, e.g. an ink underline on saffron. */
  highlightClassName?: string;
  children?: ReactNode;
};

const sizeStyles: Record<HeadingSize, string> = {
  hero: "text-[2.75rem] sm:text-6xl lg:text-[4.75rem] xl:text-[5.75rem] leading-[0.98]",
  section: "text-[2.125rem] leading-[1.14] sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.4375rem]",
  compact: "text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem]",
  card: "text-xl sm:text-[1.375rem] leading-tight tracking-[-0.02em]",
  stat: "text-4xl sm:text-5xl leading-none",
};

const toneStyles: Record<HeadingTone, string> = {
  default: "text-ink",
  inverse: "text-white",
};

const Heading = ({ as = "h2", size = "section", tone = "default", multicolor, highlightClassName, className, children, ...props }: HeadingProps) => {
  const Component = as;

  return (
    <Component className={cn("heading-display", sizeStyles[size], toneStyles[tone], className)} {...props}>
      {multicolor ? (
        <>
          {multicolor.prefix} <span className={highlightClassName ?? (tone === "inverse" ? "text-primary" : "highlight-underline")}>{multicolor.highlight}</span>
          {multicolor.suffix ? ` ${multicolor.suffix}` : null}
        </>
      ) : (
        children
      )}
    </Component>
  );
};

export default Heading;
