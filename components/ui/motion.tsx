"use client";

import { cn } from "@/lib/utils";
import { MotionConfig, animate, motion, stagger, useAnimate, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Fire a little before the element is fully on screen, and only once.
const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

/** Respects the visitor's "reduce motion" setting for every animation below. */
export const MotionProvider = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades and lifts a single block into view on scroll. */
export const Reveal = ({ delay = 0, y = 24, ...props }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEWPORT}
    transition={{ duration: 0.6, ease: EASE_OUT, delay }}
    {...props}
  />
);

type StaggerProps = {
  as?: "div" | "ul" | "ol" | "dl";
  className?: string;
  children: ReactNode;
  /** Seconds before the first child starts. */
  delay?: number;
  /** Seconds between children. */
  step?: number;
  /** Starting offset in px. */
  y?: number;
  "aria-label"?: string;
};

/**
 * Reveals its direct children one after another when scrolled into view.
 * Keeps the real list element (ul/ol/dl) so children stay valid markup.
 */
export const Stagger = ({ as = "div", className, children, delay = 0, step = 0.08, y = 24, ...rest }: StaggerProps) => {
  const [scope, animateChildren] = useAnimate<HTMLElement>();
  const inView = useInView(scope, VIEWPORT);
  const reduceMotion = useReducedMotion();
  const Tag = as as ElementType;

  useEffect(() => {
    if (!inView) return;
    animateChildren(
      ":scope > *",
      { opacity: 1, transform: "translateY(0px)" },
      { duration: reduceMotion ? 0 : 0.55, ease: EASE_OUT, delay: reduceMotion ? 0 : stagger(step, { startDelay: delay }) },
    );
  }, [inView, reduceMotion, animateChildren, step, delay]);

  return (
    <Tag
      ref={scope}
      className={cn("[&>*]:[transform:translateY(var(--stagger-y))] [&>*]:opacity-0", className)}
      style={{ "--stagger-y": `${y}px` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/** Counts a stat like "75+" or "+54%" up from zero when it scrolls into view. */
export const CountUp = ({ value }: { value: string }) => {
  const match = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT);
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    const [, prefix, number, suffix] = match;
    const decimals = number.split(".")[1]?.length ?? 0;
    const controls = animate(0, Number(number), {
      duration: reduceMotion ? 0 : 1.4,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
    // match is derived from value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value]);

  if (!match) return <>{value}</>;

  return (
    <span ref={ref}>
      <span aria-hidden>{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

/** Draws the readiness score ring and counts the number up on load. */
export const ScoreRing = ({ score, radius, circumference }: { score: number; radius: number; circumference: number }) => {
  const target = circumference * (1 - score / 100);

  return (
    <>
      <svg viewBox="0 0 56 56" className="size-full -rotate-90">
        <circle cx="28" cy="28" r={radius} fill="none" stroke="var(--cream)" strokeWidth="5" />
        <motion.circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: target }}
          transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.6 }}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-xl font-black text-ink sm:text-[1.6875rem]">
          <CountUp value={String(score)} />
        </span>
        <span className="mt-0.5 font-sans text-[10px] text-text-secondary sm:text-xs">/ 100</span>
      </span>
    </>
  );
};
