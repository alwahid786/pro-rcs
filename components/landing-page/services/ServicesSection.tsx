import ServicesTabs from "./ServicesTabs";
import { servicesContent } from "./data";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Button from "@/components/ui/Button";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";

const ServicesSection = () => {
  const { badge, heading, description, viewAll } = servicesContent;

  return (
    <section id="our-services" className="bg-background py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="max-w-[53.75rem]" descriptionClassName="max-w-[40rem]" />
        <Reveal>
          <ServicesTabs />
        </Reveal>
        <Reveal className="-mt-2">
          <Button href={viewAll.href} variant="secondary" size="lg" icon={<ArrowIcon />} className="group">
            {viewAll.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesSection;
