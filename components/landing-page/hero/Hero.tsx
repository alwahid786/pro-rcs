import ReadinessCard from "./ReadinessCard";
import { heroContent } from "./data";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import { Reveal, Stagger } from "@/components/ui/motion";

const Hero = () => {
  const { badge, heading, description, primaryButton, secondaryButton } = heroContent;

  // on desktop the hero fills the screen below the sticky header (h-20)
  return (
    <section id="top" className="bg-ink lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center">
      <div className="container grid w-full items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-12 lg:short:py-8">
        <Stagger className="flex flex-col items-start gap-7 lg:short:gap-5" step={0.12} y={32}>
          <Badge text={badge} tone="inverse" />
          <Heading as="h1" size="hero" tone="inverse" multicolor={heading} className="lg:short:text-[4.25rem] xl:short:text-[4.75rem]" />
          <p className="max-w-xl font-sans text-base leading-relaxed text-white/75 xl:text-xl lg:short:text-lg">{description}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={primaryButton.href}>{primaryButton.label}</Button>
            <Button href={secondaryButton.href} variant="outline">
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
