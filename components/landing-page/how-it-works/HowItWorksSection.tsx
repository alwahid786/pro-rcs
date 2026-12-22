import HowItWorksStep from "./HowItWorksStep";
import { howItWorksContent } from "./data";
import Button from "@/components/ui/Button";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal, Stagger } from "@/components/ui/motion";

const HowItWorksSection = () => {
  const { badge, heading, description, steps, banner } = howItWorksContent;

  return (
    <section id="process" className="bg-cream py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="max-w-[40rem]" descriptionClassName="max-w-[40rem]" />

        <Stagger as="ol" className="grid gap-11 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" step={0.12}>
          {steps.map((step, index) => (
            <HowItWorksStep key={step.title} index={index} {...step} />
          ))}
        </Stagger>

        {/* QC Advanced banner */}
        <Reveal>
        <aside className="flex flex-col gap-6 rounded-2xl bg-ink p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">{banner.eyebrow}</p>
            <p className="font-display text-lg font-bold leading-snug tracking-[-0.01em] text-white">{banner.text}</p>
          </div>
          <Button
            href={banner.button.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
            className="shrink-0 self-start sm:self-auto"
          >
            {banner.button.label}
          </Button>
        </aside>
        </Reveal>
      </div>
    </section>
  );
};

export default HowItWorksSection;
