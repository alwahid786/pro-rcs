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
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first answer open by default

  return (
    <section id="faq" className="bg-cream py-20 lg:py-30">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <Stagger className="flex flex-col items-start gap-5">
          <Badge text={badge} />
          <Heading size="compact" multicolor={heading} className="lg:text-5xl" />
        </Stagger>

        <Stagger as="ul" className="border-t border-[#d9d7ce]" step={0.06} y={16}>
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <li key={item.question} className="border-b border-[#d9d7ce]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-17 w-full cursor-pointer items-center justify-between gap-5 py-3 text-left font-display text-[17px] leading-snug font-bold tracking-[-0.015em] text-ink sm:text-[18.5px]"
                  >
                    {item.question}
                    <span aria-hidden className="shrink-0 font-sans text-[22px] leading-none font-medium transition-transform duration-300" style={{ transform: isOpen ? "rotate(45deg)" : "none" }}>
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
                      <p className="max-w-[38.75rem] pb-6 font-sans text-base leading-relaxed text-text-secondary">{item.answer}</p>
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
