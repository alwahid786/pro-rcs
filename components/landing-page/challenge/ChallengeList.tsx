"use client";

import { Stagger } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

/**
 * Numbers are hidden by default. Hovering a row with the mouse shows its number, slides its title
 * right and grows it, and dims the others. Scrolling leaves the list in its default state.
 */
const ChallengeList = ({ challenges }: { challenges: string[] }) => {
  const [active, setActive] = useState<number | null>(null);

  // scrolling clears the highlight, so rows sliding under a resting cursor don't light up
  useEffect(() => {
    const clear = () => setActive(null);
    window.addEventListener("scroll", clear, { passive: true });
    return () => window.removeEventListener("scroll", clear);
  }, []);

  return (
    <Stagger as="ol" className="border-t border-[#333]" step={0.08} y={16}>
      {challenges.map((challenge, index) => {
        const isActive = index === active;
        return (
          <li
            key={challenge}
            // only real mouse movement counts as hovering: rows sliding under a still cursor while scrolling don't
            onPointerMove={(event) => event.pointerType === "mouse" && (event.movementX || event.movementY) && setActive(index)}
            onPointerLeave={() => setActive(null)}
            className={cn(
              "relative flex min-h-22 items-center border-b py-4 transition-colors duration-300 motion-reduce:transition-none lg:h-24 lg:py-0",
              isActive ? "border-primary" : "border-[#333]",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute left-0 font-display text-[2rem] leading-none font-extrabold text-primary transition-[opacity,translate] duration-300 motion-reduce:transition-none sm:text-5xl",
                isActive ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
              )}
            >
              {index + 1}.
            </span>
            <h3
              className={cn(
                // room for the number on small screens; on desktop the title slides over instead
                "origin-left pl-12 font-display text-xl leading-[1.25] font-extrabold tracking-[-0.02em] transition-[translate,scale,color] duration-300 motion-reduce:transition-none sm:pl-16 sm:text-[1.625rem] lg:pl-0",
                isActive ? "text-white lg:translate-x-16 lg:scale-[1.08]" : active === null ? "text-white" : "text-[#777]",
              )}
            >
              {challenge}
            </h3>
          </li>
        );
      })}
    </Stagger>
  );
};

export default ChallengeList;
