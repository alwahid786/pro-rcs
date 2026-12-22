import { offerLabel } from "./data";
import type { ServiceContent } from "@/components/landing-page/services/data";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";
import { Reveal } from "@/components/ui/motion";
import TickList from "@/components/ui/TickList";
import { cn } from "@/lib/utils";

type ServiceDetailProps = {
  service: ServiceContent;
  /** Alternate sections sit on cream. */
  tinted?: boolean;
};

/** One service: icon, name and pitch on the left, "What we offer" checklist on the right. */
const ServiceDetail = ({ service, tinted }: ServiceDetailProps) => {
  const { summary, items } = service.page ?? service;

  return (
    <section id={service.id} className={cn("py-20 lg:py-30", tinted ? "bg-cream" : "bg-background")}>
      <div className="container grid items-start gap-9 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
        <Reveal>
          <LineIcon name={service.icon} className="mb-6.5 size-16 rounded-[18px] p-4" />
          <Heading size="compact" className="text-[2rem] sm:text-[2.5rem] lg:text-5xl">
            {service.title}
          </Heading>
          <p className="mt-5 max-w-[27.5rem] font-sans text-base leading-[1.7] text-text-secondary sm:text-[17px]">{summary}</p>
          {service.note && (
            <p className="relative mt-6.5 max-w-[27.5rem] pt-5.5 font-sans text-base leading-[1.55] font-semibold text-ink before:absolute before:top-0 before:left-0 before:h-0.75 before:w-7 before:bg-primary sm:text-[17px]">
              {service.note}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-2 font-sans text-[15px] font-semibold text-text-secondary">{offerLabel}</p>
          <TickList items={items} />
        </Reveal>
      </div>
    </section>
  );
};

export default ServiceDetail;
