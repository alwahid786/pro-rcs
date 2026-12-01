import Badge, { type BadgeTone } from "@/components/ui/Badge";
import Heading, { type HeadingSize } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import { Stagger } from "@/components/ui/motion";

type HeadingBlockProps = {
  badge: string;
  heading: string;
  description?: string;
  as?: "h1" | "h2";
  size?: HeadingSize;
  tone?: BadgeTone;
  className?: string;
  headingClassName?: string;
};

/** Eyebrow badge + display heading + optional intro the header of every section. */
const HeadingBlock = ({ badge, heading, description, as = "h2", size = "section", tone = "default", className, headingClassName }: HeadingBlockProps) => {
  return (
    <Stagger className={cn("flex flex-col items-start gap-5", className)}>
      <Badge text={badge} tone={tone} />
      <Heading as={as} size={size} tone={tone === "inverse" ? "inverse" : "default"} className={headingClassName}>
        {heading}
      </Heading>
      {description && (
        <p className={cn("max-w-md font-sans text-[15px] leading-relaxed", tone === "inverse" ? "text-white/75" : "text-text-secondary")}>{description}</p>
      )}
    </Stagger>
  );
};

export default HeadingBlock;
