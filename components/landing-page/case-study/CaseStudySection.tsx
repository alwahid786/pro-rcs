"use client";

import CaseStudySlider from "./CaseStudySlider";
import { caseStudyContent } from "./data";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { Reveal } from "@/components/ui/motion";

const CaseStudySection = () => {
  const { badge, heading } = caseStudyContent;

  return (
    <section id="results" className="overflow-hidden bg-primary py-20 lg:py-30">
      <Reveal>
        <CaseStudySlider
          controlsSlot={(controls) => (
            <div className="container mb-11 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <HeadingBlock badge={badge} heading={heading} tone="saffron" headingClassName="max-w-[56rem]" />
              {controls}
            </div>
          )}
        />
      </Reveal>
    </section>
  );
};

export default CaseStudySection;
