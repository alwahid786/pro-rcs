import { cn } from "@/lib/utils";

export type BadgeTone = "default" | "inverse" | "saffron";

type BadgeProps = {
  text: string;
  // eyebrow: dash + small caps label. pill: small filled tag.
  variant?: "eyebrow" | "pill";
  // default = light section, inverse = dark section, saffron = saffron section
  tone?: BadgeTone;
  className?: string;
};

const eyebrowDash: Record<BadgeTone, string> = {
  default: "bg-primary",
  inverse: "bg-primary",
  saffron: "bg-ink",
};

const eyebrowText: Record<BadgeTone, string> = {
  default: "text-text-secondary",
  inverse: "text-white/70",
  saffron: "text-ink",
};

const Badge = ({ text, variant = "eyebrow", tone = "default", className }: BadgeProps) => {
  if (variant === "pill") {
    return (
      <span className={cn("inline-flex w-fit items-center rounded-full bg-ink px-2.5 py-1 font-sans text-[11px] font-semibold text-white", className)}>
        {text}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span aria-hidden className={cn("h-0.5 w-5 rounded-full", eyebrowDash[tone])} />
      <span className={cn("font-sans text-[11px] font-semibold uppercase tracking-[0.14em]", eyebrowText[tone])}>{text}</span>
    </span>
  );
};

export default Badge;
