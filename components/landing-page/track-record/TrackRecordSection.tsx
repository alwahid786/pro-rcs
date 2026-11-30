import { clientLogos, trackRecordContent } from "./data";
import Heading from "@/components/ui/Heading";
import HeadingBlock from "@/components/ui/HeadingBlock";
import Image from "next/image";

const TrackRecordSection = () => {
  const { badge, heading, description, stats } = trackRecordContent;

  return (
    <section id="track-record" className="bg-background py-20 sm:py-24">
      <div className="container flex flex-col gap-12">
        <HeadingBlock badge={badge} heading={heading} description={description} headingClassName="lg:max-w-[60%]" />

        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Heading as="p" size="stat">
                  {stat.value}
                </Heading>
              </dd>
              <dd className="max-w-44 font-sans text-[13px] leading-snug text-text-secondary">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="grid grid-cols-3 overflow-hidden rounded-2xl border border-border sm:grid-cols-4 lg:grid-cols-6" aria-label="Clients">
          {clientLogos.map((logo) => (
            <li key={logo.name} className="-mt-px -ml-px flex h-24 items-center justify-center border-t border-l border-border bg-white p-4 sm:h-28">
              {logo.src ? (
                <Image src={logo.src} alt={logo.name} className="max-h-14 w-auto object-contain" />
              ) : (
                <span className="text-center font-sans text-[11px] font-medium text-text-secondary/70">{logo.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TrackRecordSection;
