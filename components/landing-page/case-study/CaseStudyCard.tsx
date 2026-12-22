import type { CaseStudy } from "./data";
import Heading from "@/components/ui/Heading";
import Image from "next/image";

const CaseStudyCard = ({ brand, logo, meta, headline, story, quote, attribution, stats }: CaseStudy) => (
  <article className="grid h-full overflow-hidden rounded-3xl bg-ink text-white md:grid-cols-[1.5fr_1fr]">
    <div className="flex flex-col items-start px-6 py-7 sm:px-13 sm:py-11">
      <div className="flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-3 border-primary bg-white p-2 sm:size-16">
          <Image src={logo} alt="" sizes="64px" className="h-auto max-h-full w-auto max-w-full object-contain" />
        </span>
        <p className="font-sans text-lg leading-snug font-semibold">
          {brand}
          <small className="block text-sm font-normal text-white/60">{meta}</small>
        </p>
      </div>
      <Heading as="h3" size="compact" tone="inverse" className="mt-7 mb-4 text-[1.75rem] leading-[1.08] sm:text-[2.25rem] lg:text-[2.625rem]">
        {headline}
      </Heading>
      <p className="font-sans text-[16.5px] leading-relaxed text-white/75">{story}</p>
      <blockquote className="mt-6.5 mb-1.5 font-sans text-[17px] leading-normal font-semibold">{quote}</blockquote>
      <cite className="font-sans text-[15px] text-white/60 not-italic">{attribution}</cite>
    </div>

    <dl className="grid grid-rows-3 border-t border-white/12 md:border-t-0 md:border-l">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col justify-center border-white/12 px-6 py-4.5 not-first:border-t sm:px-10 sm:py-6.5">
          <dt className="order-last mt-1.5 font-sans text-[15px] leading-snug text-white/70">{stat.label}</dt>
          <dd className="font-display text-[2.125rem] leading-tight font-extrabold tracking-[-0.04em] text-primary sm:text-[2.625rem]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </article>
);

export default CaseStudyCard;
