import Badge, { type BadgeTone } from "@/components/ui/Badge";
import Heading, { type HeadingSize, type MulticolorHeading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import { Stagger } from "@/components/ui/motion";

type HeadingBlockProps = {
  badge: string;
  heading: string | MulticolorHeading;
  /** One paragraph, or several. */
  description?: string | string[];
  as?: "h1" | "h2";
  size?: HeadingSize;
  tone?: BadgeTone;
  className?: string;
  headingClassName?: string;
  /** Extra classes for the first description paragraph, e.g. a wider max width. */
  descriptionClassName?: string;
};

/** Eyebrow badge + display heading + optional intro the header of every section. */
const HeadingBlock = ({ badge, heading, description, as = "h2", size = "section", tone = "default", className, headingClassName, descriptionClassName }: HeadingBlockProps) => {
  return (
    <Stagger className={cn("flex flex-col items-start gap-5", className)}>
      <Badge text={badge} tone={tone} />
      {typeof heading === "string" ? (
        <Heading as={as} size={size} tone={tone === "inverse" ? "inverse" : "default"} className={headingClassName}>
          {heading}
        </Heading>
      ) : (
        <Heading as={as} size={size} tone={tone === "inverse" ? "inverse" : "default"} className={headingClassName}
          multicolor={heading}
          highlightClassName={tone === "saffron" ? "highlight-underline-ink" : undefined}
        />
      )}
      {[description ?? []].flat().map((paragraph, index) => (
        <p
          key={index}
          className={cn(
            "font-sans text-base leading-[1.7] sm:text-[17px]",
            index === 0 ? cn("mt-4 max-w-[24.375rem]", descriptionClassName) : "-mt-1 max-w-[40rem]",
            tone === "inverse" ? "text-white/75" : "text-text-secondary",
          )}
        >
          {paragraph}
        </p>
      ))}
    </Stagger>
  );
};

export default HeadingBlock;
