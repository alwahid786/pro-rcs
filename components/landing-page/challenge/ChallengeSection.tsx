import ChallengeList from "./ChallengeList";
import { challengeContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";

const ChallengeSection = () => {
  const { badge, heading, description, challenges } = challengeContent;

  return (
    <section id="challenge" className="bg-ink py-20 lg:py-30">
      <div className="container grid items-start gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <HeadingBlock
          badge={badge}
          heading={heading}
          description={description}
          tone="inverse"
          size="compact"
          headingClassName="lg:text-5xl"
          descriptionClassName="max-w-[28.75rem] sm:text-[1.3125rem]"
        />

        <ChallengeList challenges={challenges} />
      </div>
    </section>
  );
};

export default ChallengeSection;
