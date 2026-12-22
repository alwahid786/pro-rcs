"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, type ReactNode } from "react";

type StickyCenterProps = {
  children: ReactNode;
  className?: string;
  /**
   * Stop travelling once level with the middle of the column beside it, instead of
   * riding all the way to its bottom. For short neighbouring columns.
   */
  stopAtMiddle?: boolean;
};

/**
 * On desktop (lg), scrolls up until it sits in the vertical middle of the screen below the
 * sticky header, then stays there while the column next to it scrolls past.
 * Its height is measured, so the centring is exact whatever the text wraps to.
 * Use as a direct child of a grid row.
 */
const StickyCenter = ({ children, className, stopAtMiddle }: StickyCenterProps) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const measure = () => outer.style.setProperty("--sticky-h", `${inner.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    // the outer box is the track the heading can move along: the full row, or down to the row's middle
    <div ref={outerRef} className={cn(stopAtMiddle ? "lg:h-[calc(50%+var(--sticky-h,0px)/2)] lg:self-start" : "lg:self-stretch", className)}>
      {/* header is 5.25rem: centre in the space below it, but never closer than 1.5rem under it */}
      <div ref={innerRef} className="lg:sticky lg:top-[max(6.75rem,calc((100svh+5.25rem-var(--sticky-h,0px))/2))]">
        {children}
      </div>
    </div>
  );
};

export default StickyCenter;
