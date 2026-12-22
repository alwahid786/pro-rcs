"use client";

import { servicesContent, type ServiceContent } from "./data";
import Heading from "@/components/ui/Heading";
import { EASE_OUT } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ANCHOR_NAVIGATE_EVENT, type AnchorNavigateEvent } from "@/components/ui/ScrollLink";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const number = (index: number) => String(index + 1).padStart(2, "0");

const ServicePanel = ({ service, index }: { service: ServiceContent; index: number }) => (
  <>
    <div className="flex items-start justify-between gap-6">
      <Heading as="h3" size="compact" className="text-[1.75rem] leading-[1.1] sm:text-[2.125rem] lg:text-[2.125rem]">
        {service.title}
      </Heading>
      <span aria-hidden className="font-display text-5xl leading-[0.9] font-extrabold text-primary sm:text-[4rem]">
        {number(index)}
      </span>
    </div>
    <p className="mt-3 max-w-[35rem] font-sans text-base leading-relaxed text-text-secondary">{service.summary}</p>
    <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {service.items.map((item) => (
        <li key={item} className="flex gap-2.5 font-sans text-[14.5px] leading-snug font-medium text-ink">
          <span aria-hidden className="shrink-0 text-[#d9940f]">
            •
          </span>
          {item}
        </li>
      ))}
    </ul>
    {service.note && <p className="mt-7 border-t border-[#dcdad1] pt-5 font-sans text-[15px] leading-normal font-semibold text-ink">{service.note}</p>}
  </>
);

/** Service names on the left; the selected one's details in a panel on the right. */
const ServicesTabs = () => {
  const { services } = servicesContent;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const service = services[active];

  // links to "#<service id>" (footer, other pages) open that tab and bring the whole block into view
  useEffect(() => {
    const indexOf = (id: string) => services.findIndex((item) => item.id === id);
    const reveal = (index: number, behavior: ScrollBehavior) => {
      setActive(index);
      rootRef.current?.scrollIntoView({ behavior, block: "start" });
    };

    const fromHash = indexOf(window.location.hash.slice(1));
    if (fromHash >= 0) reveal(fromHash, "auto");

    const onNavigate = (event: Event) => {
      const index = indexOf((event as AnchorNavigateEvent).detail.id);
      if (index < 0) return;
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      reveal(index, reduceMotion ? "auto" : "smooth");
    };
    window.addEventListener(ANCHOR_NAVIGATE_EVENT, onNavigate);
    return () => window.removeEventListener(ANCHOR_NAVIGATE_EVENT, onNavigate);
  }, [services]);

  // arrow keys move between tabs, as screen reader users expect
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    const target = event.key === "Home" ? 0 : event.key === "End" ? services.length - 1 : step ? (active + step + services.length) % services.length : null;
    if (target === null) return;
    event.preventDefault();
    setActive(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div ref={rootRef} className="grid overflow-hidden rounded-2xl border border-border lg:grid-cols-[26.25rem_1fr]">
      <div role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={handleKeyDown} className="-mt-px flex flex-col">
        {services.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="service-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "flex min-h-16 cursor-pointer items-center gap-4.5 border-t border-border px-6 text-left font-display text-[17px] leading-tight font-extrabold tracking-[-0.02em] transition-colors duration-200 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary sm:min-h-19 sm:text-[19px]",
                isActive ? "bg-ink text-white" : "text-ink hover:bg-cream",
              )}
            >
              <span className={cn("font-sans text-xs font-semibold tracking-normal", isActive ? "text-primary" : "text-text-secondary/70")}>{number(index)}</span>
              {item.title}
            </button>
          );
        })}
      </div>

      <div id="service-panel" role="tabpanel" aria-labelledby={service.id} className="grid bg-cream px-6 py-8 sm:px-12 sm:py-11 lg:min-h-[26.25rem]">
        {/* every service rendered invisibly in the same cell: the panel takes the tallest one's height, so nothing below jumps when tabs change */}
        {services.map((item, index) => (
          <div key={item.id} aria-hidden className="invisible [grid-area:1/1]">
            <ServicePanel service={item} index={index} />
          </div>
        ))}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="[grid-area:1/1]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <ServicePanel service={service} index={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ServicesTabs;
