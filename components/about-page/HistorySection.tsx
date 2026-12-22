import { historyContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";
import StatsGrid from "@/components/ui/StatsGrid";
import TickList from "@/components/ui/TickList";

const paragraphClass = "font-sans text-base leading-[1.75] text-[#3d3b37] sm:text-[17px]";

const HistorySection = () => {
  const { badge, heading, note, intro, strengths, paragraphs, stats } = historyContent;

  return (
    <section id="company-history" className="bg-background py-20 lg:py-30">
      <div className="container">
        <div className="grid items-start gap-9 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
          <div>
            <HeadingBlock badge={badge} heading={heading} size="compact" headingClassName="lg:text-5xl" />
            <Reveal delay={0.2}>
              <p className="relative mt-6.5 max-w-[27.5rem] pt-5.5 font-sans text-base leading-[1.55] font-semibold text-ink before:absolute before:top-0 before:left-0 before:h-0.75 before:w-7 before:bg-primary sm:text-[17px]">
                {note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className={paragraphClass}>{intro}</p>
            <TickList items={strengths} className="my-7" />
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={`${paragraphClass} not-last:mb-4.5`}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <StatsGrid stats={stats} className="mt-16 border-t border-border pt-11 lg:mt-18" />
      </div>
    </section>
  );
};

export default HistorySection;
