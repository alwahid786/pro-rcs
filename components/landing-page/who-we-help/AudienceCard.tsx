import type { AudienceCardContent } from "./data";
import Badge from "@/components/ui/Badge";
import Heading from "@/components/ui/Heading";
import ScrollLink from "@/components/ui/ScrollLink";

const AudienceCard = ({ tag, quote, description, linkLabel }: AudienceCardContent) => {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-6 sm:p-7">
      <Badge text={tag} variant="pill" />
      <Heading as="h3" size="card" className="mt-5">
        {quote}
      </Heading>
      <p className="mt-3 flex-1 font-sans text-[13px] leading-relaxed text-text-secondary">{description}</p>
      <ScrollLink href="#contact" className="group mt-8 flex items-center justify-between gap-3 border-t border-border pt-4 font-sans text-[13px] font-semibold text-ink">
        {linkLabel}
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </ScrollLink>
    </article>
  );
};

export default AudienceCard;
