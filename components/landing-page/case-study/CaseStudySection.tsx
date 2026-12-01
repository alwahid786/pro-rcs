import { caseStudyContent } from "./data";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import { CountUp, Reveal, Stagger } from "@/components/ui/motion";

const CaseStudySection = () => {
  const { badge, heading, description, quote, attribution, stats } = caseStudyContent;

  return (
    <section id="results" className="bg-primary py-20 sm:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <HeadingBlock badge={badge} heading={heading} description={description} tone="saffron" size="compact" />
          <Reveal delay={0.2}>
          <figure className="flex flex-col gap-1">
            <blockquote className="font-sans text-[15px] font-semibold text-ink">{quote}</blockquote>
            <figcaption className="font-sans text-[13px] text-ink/75">{attribution}</figcaption>
          </figure>
          </Reveal>
        </div>

        <Stagger as="dl" className="flex flex-col overflow-hidden rounded-2xl bg-ink" step={0.12}>
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between gap-6 border-b border-primary/40 px-6 py-7 last:border-b-0">
              <dt className="order-last max-w-40 text-right font-sans text-xs leading-snug text-white/80">{stat.label}</dt>
              <dd>
                <Heading as="p" size="stat" className="text-primary">
                  <CountUp value={stat.value} />
                </Heading>
              </dd>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default CaseStudySection;
