import { missionContent } from "./data";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import LineIcon from "@/components/ui/LineIcon";
import { Stagger } from "@/components/ui/motion";

const MissionSection = () => {
  const { badge, heading, items, cta } = missionContent;

  return (
    <section id="mission" className="bg-ink py-20 lg:py-30">
      <div className="container">
        <HeadingBlock badge={badge} heading={heading} tone="inverse" />

        <Stagger as="ul" className="mt-13 border-b border-white/15" step={0.1} y={16}>
          {items.map((item, index) => (
            <li key={item.title} className="group grid gap-x-8 gap-y-4 border-t border-white/15 py-8 sm:grid-cols-[1fr_2fr] sm:py-10">
              <div>
                {item.icon && <LineIcon name={item.icon} className="mb-4 size-11 rounded-xl p-2.5" />}
                <Heading as="h3" size="compact" tone="inverse" className="text-2xl leading-[1.2] transition-colors duration-200 group-hover:text-primary sm:text-[1.875rem] lg:text-[1.875rem]">
                  {item.title}
                </Heading>
              </div>
              <div className="flex flex-col items-start gap-4">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="font-sans text-base leading-[1.7] text-[#c9c7c1] sm:text-[17px]">
                    {paragraph}
                  </p>
                ))}
                {/* the last row ("How We Can Help") ends with the contact button */}
                {index === items.length - 1 && (
                  <Button href={cta.href} size="lg" className="mt-2.5">
                    {cta.label}
                  </Button>
                )}
              </div>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default MissionSection;
