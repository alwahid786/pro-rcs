import { howItWorksContent, type HowItWorksStepContent } from "./data";
import Heading from "@/components/ui/Heading";

type HowItWorksStepProps = HowItWorksStepContent & {
  index: number;
};

const HowItWorksStep = ({ index, title, description, deliverable }: HowItWorksStepProps) => {
  return (
    <li className="flex flex-col">
      <div className="flex items-center gap-3" aria-hidden>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-sans text-xs font-bold text-ink">{index + 1}</span>
        <span className="h-0.5 flex-1 bg-ink" />
      </div>
      <Heading as="h3" size="card" className="mt-5">
        {title}
      </Heading>
      <p className="mt-2 font-sans text-[13px] leading-relaxed text-text-secondary">{description}</p>
      <p className="mt-4 font-sans text-[13px] font-semibold text-ink">
        {howItWorksContent.deliverablePrefix} {deliverable}
      </p>
    </li>
  );
};

export default HowItWorksStep;
