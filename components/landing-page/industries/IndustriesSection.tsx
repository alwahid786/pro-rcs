import { industriesContent } from "./data";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Button from "@/components/ui/Button";
import HeadingBlock from "@/components/ui/HeadingBlock";
import LineIcon from "@/components/ui/LineIcon";
import { Reveal, Stagger } from "@/components/ui/motion";
import StickyCenter from "@/components/ui/StickyCenter";

const IndustriesSection = () => {
  const { badge, heading, description, industries, reach, viewAll } = industriesContent;

  return (
    <section id="industries-we-serve" className="bg-ink py-20 lg:py-30">
      <div className="container grid items-start gap-11 lg:grid-cols-[1fr_2fr] lg:gap-16">
        {/* heading scrolls to the middle of the screen, then stays there while the list passes */}
        <StickyCenter>
          <HeadingBlock badge={badge} heading={heading} description={description} tone="inverse" size="compact" headingClassName="lg:text-5xl" />
        </StickyCenter>

        <div className="flex flex-col gap-10">
          <Stagger as="ul" className="border-b border-white/15" step={0.08} y={16}>
            {industries.map((industry) => (
              <li key={industry.id} id={industry.id} className="group grid gap-x-8 gap-y-3 border-t border-white/15 py-6 sm:grid-cols-[1fr_2fr] sm:py-8">
                <div>
                  {/* same icon as on the Industries page */}
                  <LineIcon name={industry.icon} className="mb-4 size-11 rounded-xl p-2.5" />
                  <h3 className="font-display text-xl leading-tight font-extrabold tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-primary group-data-targeted:text-primary sm:text-[1.4375rem]">
                    {industry.title}
                  </h3>
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-white/70">{industry.description}</p>
              </li>
            ))}
          </Stagger>

          <Reveal className="flex flex-wrap items-center gap-x-3.5 gap-y-3 font-sans text-[15px] text-white/70">
            <span className="mr-2 w-full sm:w-auto">{reach.lead}</span>
            {reach.markets.map((market) => (
              <span key={market} className="rounded-full bg-primary px-4 py-1.5 leading-snug font-semibold text-ink">
                {market}
              </span>
            ))}
          </Reveal>

          <Reveal>
            <Button href={viewAll.href} size="lg" icon={<ArrowIcon />} className="group">
              {viewAll.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
