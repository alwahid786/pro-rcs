import ReadinessCard from "./ReadinessCard";
import { heroContent } from "./data";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";

const Hero = () => {
  const { badge, heading, description, primaryButton, secondaryButton } = heroContent;

  return (
    <section id="top" className="bg-ink">
      <div className="container grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-7">
          <Badge text={badge} tone="inverse" />
          <Heading as="h1" size="hero" tone="inverse" multicolor={heading} />
          <p className="max-w-xl font-sans text-base leading-relaxed text-white/75 xl:text-xl">{description}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={primaryButton.href}>{primaryButton.label}</Button>
            <Button href={secondaryButton.href} variant="outline">
              {secondaryButton.label}
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ReadinessCard />
        </div>
      </div>
    </section>
  );
};

export default Hero;
