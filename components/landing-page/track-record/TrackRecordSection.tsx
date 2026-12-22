import LogoCarousel from "./LogoCarousel";
import { trackRecordContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";
import StatsGrid from "@/components/ui/StatsGrid";

const TrackRecordSection = () => {
  const { badge, heading, description, stats } = trackRecordContent;

  return (
    <section id="track-record" className="bg-background py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="max-w-[45rem]" />

        <StatsGrid stats={stats} />

        <Reveal>
          <LogoCarousel />
        </Reveal>
      </div>
    </section>
  );
};

export default TrackRecordSection;
