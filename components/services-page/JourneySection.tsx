import { infrastructureContent, journeyContent } from "./data";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import LineIcon from "@/components/ui/LineIcon";
import { Reveal, Stagger } from "@/components/ui/motion";

/** "From concept creation to expansion": nine capability cards, then the franchise support infrastructure. */
const JourneySection = () => {
  const { badge, heading, cards } = journeyContent;
  const infra = infrastructureContent;

  return (
    <section id="franchise-journey" className="bg-cream py-20 lg:py-30">
      <div className="container">
        <HeadingBlock badge={badge} heading={heading} />

        <Stagger
          as="ul"
          step={0.06}
          y={16}
          className="mt-13 grid overflow-hidden rounded-3xl bg-white sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <li key={card.title} className="group bg-white p-7 transition-colors duration-300 hover:bg-ink sm:p-9">
              <LineIcon name={card.icon} />
              <Heading as="h3" size="card" className="mt-6 mb-2.5 transition-colors duration-300 group-hover:text-white">
                {card.title}
              </Heading>
              <p className="font-sans text-[15px] leading-[1.65] text-text-secondary transition-colors duration-300 group-hover:text-[#c9c7c1]">{card.description}</p>
            </li>
          ))}
        </Stagger>

        <Reveal className="mt-6 rounded-3xl bg-[linear-gradient(150deg,#2a2210,#111111_50%)] px-6.5 py-8 text-white sm:px-10 sm:py-11">
          <Heading as="h3" size="compact" tone="inverse" className="text-[1.625rem] leading-[1.2] sm:text-[2.125rem] lg:text-[2.125rem]">
            {infra.title}
          </Heading>
          <p className="mt-2.5 max-w-[35rem] font-sans text-base text-[#c9c7c1]">{infra.description}</p>

          <div className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {infra.groups.map((group) => (
              <div key={group.title}>
                <h4 className="mb-4 border-t-2 border-primary pt-4.5 font-display text-lg leading-[1.3] font-bold tracking-[-0.01em]">{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item} className="relative mt-2.5 pl-6.5 font-sans text-[14.5px] leading-normal text-[#dedbd3]">
                      <span aria-hidden className="absolute top-1 left-0.5 h-1.5 w-3 -rotate-45 border-b-2 border-l-2 border-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default JourneySection;
