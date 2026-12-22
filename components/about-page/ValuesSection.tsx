import { valuesContent } from "./data";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Stagger } from "@/components/ui/motion";

const ValuesSection = () => {
  const { badge, heading, values } = valuesContent;

  return (
    <section id="core-values" className="bg-primary py-20 lg:py-30">
      <div className="container">
        <HeadingBlock badge={badge} heading={heading} tone="saffron" />

        <Stagger as="ul" className="mt-13 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" step={0.07} y={16}>
          {values.map((value) => (
            <li key={value.title} className="rounded-[20px] bg-ink p-7 pb-7.5 transition-transform duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0">
              <Heading as="h3" size="card" tone="inverse" className="text-2xl leading-[1.2] sm:text-2xl">
                {value.title}
              </Heading>
              <p className="mt-2.5 font-sans text-[15.5px] leading-[1.65] text-[#dedbd3]">{value.description}</p>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default ValuesSection;
