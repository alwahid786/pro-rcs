import { howItWorksContent, type HowItWorksStepContent } from "./data";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";

const HowItWorksStep = ({ icon, title, description, deliverable }: HowItWorksStepContent) => {
  return (
    <li className="flex flex-col">
      <div className="flex items-center" aria-hidden>
        {/* the icon replaces the step number; the line still reads left to right */}
        <LineIcon name={icon} className="size-11 rounded-xl p-2.5" />
        <span className="h-[3px] flex-1 bg-ink" />
      </div>
      <Heading as="h3" size="card" className="mt-3.5 text-2xl leading-[1.3] sm:text-[1.625rem]">
        {title}
      </Heading>
      <p className="mt-2 font-sans text-[15px] leading-relaxed text-text-secondary">{description}</p>
      <p className="mt-3.5 font-sans text-sm leading-snug font-semibold text-ink">
        {howItWorksContent.deliverablePrefix} {deliverable}
      </p>
    </li>
  );
};

export default HowItWorksStep;
