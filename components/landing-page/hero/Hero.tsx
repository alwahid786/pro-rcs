import ReadinessCard from "./ReadinessCard";
import { heroContent } from "./data";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import { Reveal, Stagger } from "@/components/ui/motion";

const Hero = () => {
  const { badge, heading, description, primaryButton, secondaryButton } = heroContent;

  // on desktop the hero fills the screen below the sticky header (h-21)
  return (
    <section id="top" className="bg-ink lg:flex lg:min-h-[calc(100svh-5.25rem)] lg:items-center">
      <div className="container grid w-full items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-12 lg:short:py-8">
        <Stagger className="flex flex-col items-start gap-7 lg:short:gap-5" step={0.12} y={32}>
          <Badge text={badge} tone="inverse" />
          <Heading
            as="h1"
            size="hero"
            tone="inverse"
            multicolor={heading}
            className="text-[2.375rem] leading-[1.04] sm:text-5xl lg:text-[3.25rem] xl:text-[3.625rem] lg:short:text-[3rem] xl:short:text-[3.25rem]"
          />
          <p className="max-w-[33rem] font-sans text-[17px] leading-[1.63] text-white/78 sm:text-lg xl:text-[1.15625rem]">{description}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={primaryButton.href} size="lg">
              {primaryButton.label}
            </Button>
            <Button href={secondaryButton.href} variant="outline" size="lg">
              {secondaryButton.label}
            </Button>
          </div>
        </Stagger>

        <Reveal className="flex justify-center lg:justify-end" delay={0.35} y={40}>
          <ReadinessCard />
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
