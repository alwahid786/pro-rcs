import { askContent } from "./data";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import { Stagger } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/** Two closing prompts: a dark card and a saffron card, both leading to the contact form. */
const AskSection = () => (
  <section className="bg-cream py-20 lg:py-30">
    <Stagger className="container grid gap-5 md:grid-cols-2" y={16}>
      {askContent.map((card, index) => {
        const saffron = index === 1;
        return (
          <div key={card.title} className={cn("flex flex-col items-start rounded-3xl p-7.5 sm:p-11", saffron ? "bg-primary text-ink" : "bg-ink text-white")}>
            <Heading as="h2" size="compact" tone={saffron ? "default" : "inverse"} className="text-[1.625rem] leading-[1.15] sm:text-[2.125rem] lg:text-[2.125rem]">
              {card.title}
            </Heading>
            {card.description && <p className="mt-4 font-sans text-base leading-[1.65] text-[#c9c7c1] sm:text-[17px]">{card.description}</p>}
            <Button href={card.cta.href} size="lg" variant={saffron ? "secondary" : "primary"} className={cn("mt-8", saffron && "md:mt-auto")}>
              {card.cta.label}
            </Button>
          </div>
        );
      })}
    </Stagger>
  </section>
);

export default AskSection;
