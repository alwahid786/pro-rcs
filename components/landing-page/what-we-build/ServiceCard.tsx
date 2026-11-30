import type { ServiceCardContent } from "./data";
import ServiceTag from "./ServiceTag";
import Heading from "@/components/ui/Heading";

type ServiceCardProps = ServiceCardContent & {
  index: number;
};

const ServiceCard = ({ index, title, inHouse, summary, items }: ServiceCardProps) => {
  return (
    <article className="-mt-px -ml-px flex flex-col border-t border-l border-border bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-[11px] font-semibold text-text-secondary/70">{String(index + 1).padStart(2, "0")}</span>
        <ServiceTag inHouse={inHouse} />
      </div>
      <Heading as="h3" size="card" className="mt-4">
        {title}
      </Heading>
      <p className="mt-2 font-sans text-[13px] leading-relaxed text-text-secondary">{summary}</p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 font-sans text-[13px] leading-snug text-ink">
            <span aria-hidden className="shrink-0">
              •
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ServiceCard;
