import AudienceCard from "./AudienceCard";
import { whoWeHelpContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";

const WhoWeHelpSection = () => {
  const { badge, heading, cards } = whoWeHelpContent;

  return (
    <section id="who-we-help" className="bg-cream py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} headingClassName="lg:max-w-[72%]" />
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <AudienceCard key={card.tag} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeHelpSection;
