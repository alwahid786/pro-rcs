import ServiceCard from "./ServiceCard";
import ServiceTag from "./ServiceTag";
import { whatWeBuildContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";

const WhatWeBuildSection = () => {
  const { badge, heading, description, services } = whatWeBuildContent;

  return (
    <section id="what-we-build" className="bg-background py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <div className="flex flex-col gap-5">
          <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="lg:max-w-[59%]" />
          <div className="flex gap-5">
            <ServiceTag inHouse />
            <ServiceTag inHouse={false} />
          </div>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;
