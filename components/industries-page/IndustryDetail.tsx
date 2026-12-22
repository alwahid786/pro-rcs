import type { IndustryContent } from "@/components/landing-page/industries/data";
import Heading from "@/components/ui/Heading";
import LineIcon from "@/components/ui/LineIcon";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

type IndustryDetailProps = {
  industry: IndustryContent;
  /** Alternate sections sit on cream. */
  tinted?: boolean;
};

/** One industry: icon and name on the left, how we help and focus tags on the right. */
const IndustryDetail = ({ industry, tinted }: IndustryDetailProps) => (
  <section id={industry.id} className={cn("py-20 lg:py-30", tinted ? "bg-cream" : "bg-background")}>
    <div className="container grid items-start gap-9 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
      <Reveal>
        <LineIcon name={industry.icon} className="mb-6.5 size-16 rounded-[18px] p-4" />
        <Heading size="compact" className="text-[2rem] sm:text-[2.5rem] lg:text-5xl">
          {industry.title}
        </Heading>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="font-sans text-base leading-[1.75] text-[#3d3b37] sm:text-[17px]">{industry.description}</p>
        <ul aria-label={`${industry.title} focus areas`} className="mt-7 flex flex-wrap gap-2">
          {industry.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-ink px-3.75 py-2.25 font-sans text-sm leading-[1.3] font-medium text-white">
              {tag}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default IndustryDetail;
