import { whatWeBuildContent } from "./data";
import { cn } from "@/lib/utils";

/** Filled dot = in house, hollow dot = with partners. */
const ServiceTag = ({ inHouse }: { inHouse: boolean }) => {
  const { legend } = whatWeBuildContent;

  return (
    <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium text-ink">
      <span aria-hidden className={cn("size-1.5 rounded-full border border-ink", inHouse && "bg-ink")} />
      {inHouse ? legend.inHouse : legend.partners}
    </span>
  );
};

export default ServiceTag;
