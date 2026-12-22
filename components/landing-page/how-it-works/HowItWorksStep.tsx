import { howItWorksContent, type HowItWorksStepContent } from "./data";
import Heading from "@/components/ui/Heading";

type HowItWorksStepProps = HowItWorksStepContent & {
  index: number;
};

const HowItWorksStep = ({ index, title, description, deliverable }: HowItWorksStepProps) => {
  return (
    <li className="flex flex-col">
      <div className="flex items-center" aria-hidden>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-[15px] font-extrabold text-ink">{index + 1}</span>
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
