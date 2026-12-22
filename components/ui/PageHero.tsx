import Badge from "@/components/ui/Badge";
import Heading, { type MulticolorHeading } from "@/components/ui/Heading";
import { Reveal, Stagger } from "@/components/ui/motion";
import ScrollLink from "@/components/ui/ScrollLink";

export type JumpLink = { label: string; href: string };

type PageHeroProps = {
  badge: string;
  heading: MulticolorHeading;
  lead: string;
  /** Pills that jump to sections further down the page. */
  links?: JumpLink[];
};

/** Dark intro at the top of the inner pages (About, Services, Industries). */
const PageHero = ({ badge, heading, lead, links }: PageHeroProps) => (
  <section className="bg-ink py-16 lg:pt-26 lg:pb-24">
    <div className="container">
      <Stagger className="flex flex-col items-start gap-5">
        <Badge text={badge} tone="inverse" />
        <Heading
          as="h1"
          tone="inverse"
          multicolor={heading}
          className="max-w-[60rem] text-[2.375rem] leading-none sm:text-[3.25rem] lg:text-[4rem] xl:text-[4.625rem]"
        />
        <p className="mt-2 max-w-[40rem] font-sans text-[17px] leading-[1.65] text-[#c9c7c1] sm:text-[18.5px]">{lead}</p>
      </Stagger>

      {links && links.length > 0 && (
        <Reveal delay={0.25}>
          <nav aria-label="On this page" className="mt-10">
            <ul className="flex flex-wrap gap-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <ScrollLink
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-[#444] px-4.5 py-2.5 font-sans text-[15px] leading-[1.3] font-medium text-white transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-ink"
                  >
                    {link.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      )}
    </div>
  </section>
);

export default PageHero;
