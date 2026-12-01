"use client";

import { faqSectionContent } from "./data";
import Badge from "@/components/ui/Badge";
import Heading from "@/components/ui/Heading";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Stagger } from "@/components/ui/motion";

const accordionTransition = { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

const FaqSection = () => {
  const { badge, heading, items } = faqSectionContent;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-cream py-20 sm:py-24">
      <div className="container grid gap-10 lg:grid-cols-[24%_62%] lg:justify-between">
        <Stagger className="flex flex-col items-start gap-5">
          <Badge text={badge} />
          <Heading>{heading}</Heading>
        </Stagger>

        <Stagger as="ul" className="border-t border-border" step={0.06} y={16}>
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <li key={item.question} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-[15px] font-semibold lg:py-6 lg:text-lg xl:text-xl text-ink"
                  >
                    {item.question}
                    <span aria-hidden className="shrink-0 text-lg font-normal transition-transform duration-300" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={accordionTransition}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-5 font-sans text-sm leading-relaxed text-text-secondary">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};

export default FaqSection;
