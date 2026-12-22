import { expertsContent } from "./data";
import { ServiceAreaCards } from "@/components/industries-page";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";
import StickyCenter from "@/components/ui/StickyCenter";
import { cn } from "@/lib/utils";

/** Also used on the Industries page. */
const ExpertsSection = ({ tinted }: { tinted?: boolean }) => {
  const { badge, heading, paragraphs } = expertsContent;

  return (
    <section id="experts" className={cn("py-20 lg:py-30", tinted ? "bg-cream" : "bg-background")}>
      <div className="container">
        <div className="grid items-start gap-9 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
          {/* moves with the scroll until level with the middle of the text, then stops */}
          <StickyCenter stopAtMiddle>
            <HeadingBlock badge={badge} heading={heading} size="compact" headingClassName="lg:text-5xl" />
          </StickyCenter>
          <Reveal delay={0.1} className="flex flex-col gap-4.5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="font-sans text-base leading-[1.75] text-[#3d3b37] sm:text-[17px]">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <ServiceAreaCards className="mt-13" />
      </div>
    </section>
  );
};

export default ExpertsSection;
