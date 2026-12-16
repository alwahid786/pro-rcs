import LogoCarousel from "./LogoCarousel";
import { trackRecordContent } from "./data";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { CountUp, Reveal, Stagger } from "@/components/ui/motion";

const TrackRecordSection = () => {
  const { badge, heading, description, stats } = trackRecordContent;

  return (
    <section id="track-record" className="bg-background py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="lg:max-w-[60%]" />

        <Stagger as="dl" className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Heading as="p" size="stat">
                  <CountUp value={stat.value} />
                </Heading>
              </dd>
              <dd className="max-w-44 font-sans text-[13px] leading-snug text-text-secondary">{stat.label}</dd>
            </div>
          ))}
        </Stagger>

        <Reveal>
          <LogoCarousel />
        </Reveal>
      </div>
    </section>
  );
};

export default TrackRecordSection;
