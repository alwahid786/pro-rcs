import { serviceAreasContent } from "./data";
import Heading from "@/components/ui/Heading";
import { Stagger } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/** The two practice areas as dark cards (Industries and About pages). */
const ServiceAreaCards = ({ className }: { className?: string }) => (
  <Stagger className={cn("grid gap-5 md:grid-cols-2", className)} y={16}>
    {serviceAreasContent.areas.map((area) => (
      <div key={area.title} className="rounded-3xl bg-ink p-7 sm:p-10">
        <Heading as="h3" size="compact" className="mb-3.5 text-2xl leading-[1.2] text-primary sm:text-[1.75rem] lg:text-[1.75rem]">
          {area.title}
        </Heading>
        <p className="font-sans text-base leading-[1.7] text-[#dedbd3] sm:text-[17px]">{area.description}</p>
      </div>
    ))}
  </Stagger>
);

export default ServiceAreaCards;
