import { reachContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Stagger } from "@/components/ui/motion";

const ReachSection = () => {
  const { badge, heading, markets } = reachContent;

  return (
    <section id="global-reach" className="bg-background py-20 lg:py-30">
      <div className="container">
        <HeadingBlock badge={badge} heading={heading} headingClassName="max-w-[50rem]" />
        <Stagger as="ul" className="mt-13 grid gap-5 sm:grid-cols-3" y={16}>
          {markets.map((market) => (
            <li
              key={market}
              className="border-t-4 border-primary pt-5 font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.035em] text-ink sm:text-[2.25rem] lg:text-[2.875rem]"
            >
              {market}
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default ReachSection;
