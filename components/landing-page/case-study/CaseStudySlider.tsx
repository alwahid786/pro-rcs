"use client";

import CaseStudyCard from "./CaseStudyCard";
import { caseStudyContent } from "./data";
import { cn } from "@/lib/utils";
import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// slow, steady drift, as in the design (px per second)
const DRIFT_SPEED = 40;
// after someone uses the arrows, dots, swipe or wheel, wait this long before drifting again
const RESUME_AFTER_MS = 1000;

const ArrowIcon = ({ flip }: { flip?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className={flip ? "rotate-180" : undefined}>
    <path d="M3 10h14M11 4l6 6-6 6" />
  </svg>
);

const controlClass =
  "grid size-13 cursor-pointer place-items-center rounded-full border-[1.5px] border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";

/** Brand slider that drifts slowly and loops forever; arrows, dots and swipe take over for a moment, hover, focus or pause stop it. */
const CaseStudySlider = ({ controlsSlot }: { controlsSlot?: (controls: React.ReactNode) => React.ReactNode }) => {
  const { studies } = caseStudyContent;
  const trackRef = useRef<HTMLUListElement>(null);
  const inView = useInView(trackRef, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside the slider

  const count = studies.length;

  // distance between two cards
  const stepWidth = () => {
    const cards = trackRef.current?.children as HTMLCollectionOf<HTMLElement> | undefined;
    return cards && cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
  };
  // card position in the track, which holds three copies of the list
  const position = () => {
    const track = trackRef.current;
    const step = stepWidth();
    return track && step ? track.scrollLeft / step : count;
  };

  const restUntil = useRef(0);
  const rest = () => (restUntil.current = performance.now() + RESUME_AFTER_MS);

  const scrollToCard = useCallback(
    (trackIndex: number) => {
      rest();
      const track = trackRef.current;
      const step = stepWidth();
      if (track && step) track.scrollTo({ left: trackIndex * step, behavior: reduceMotion ? "auto" : "smooth" });
    },
    [reduceMotion],
  );
  const step = useCallback((by: number) => scrollToCard(Math.round(position()) + by), [scrollToCard]); // eslint-disable-line react-hooks/exhaustive-deps

  // start on the middle copy, and keep it there when the size changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = () => {
      const index = Math.round(position()) % count;
      track.scrollLeft = (count + index) * stepWidth();
    };
    track.scrollLeft = count * stepWidth();
    const observer = new ResizeObserver(center);
    observer.observe(track);
    return () => observer.disconnect();
  }, [count]); // eslint-disable-line react-hooks/exhaustive-deps

  // once scrolling stops in an outer copy, jump to the same card in the middle copy: invisible, so the loop never ends
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const pos = position();
    setActive(((Math.round(pos) % count) + count) % count);
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const settled = position();
      if (settled < count - 0.5) track.scrollLeft += count * stepWidth();
      else if (settled >= 2 * count - 0.5) track.scrollLeft -= count * stepWidth();
    }, 150);
  };
  useEffect(() => () => clearTimeout(settleTimer.current), []);

  // mouse drag: touch already swipes natively, so this is for mice and trackpad clicks
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, time: 0 });
  const fling = useRef(0); // px per second left over after a drag

  const handlePointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, time: event.timeStamp };
    fling.current = 0;
    setDragging(true);
  };
  const handlePointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    if (!dragging) return;
    const dx = event.clientX - drag.current.x;
    const dt = Math.max(event.timeStamp - drag.current.time, 1) / 1000;
    drag.current = { x: event.clientX, time: event.timeStamp };
    event.currentTarget.scrollLeft -= dx;
    fling.current = fling.current * 0.6 + (-dx / dt) * 0.4;
    rest();
  };
  const handlePointerUp = (event: React.PointerEvent<HTMLUListElement>) => {
    if (!dragging) return;
    // holding still before letting go means no fling; when paused the cards snap instead of gliding
    if (event.timeStamp - drag.current.time > 100 || !playing || reduceMotion) fling.current = 0;
    setDragging(false);
    rest();
  };

  // drift: move a little each frame while playing, not held, on screen and not resting after a manual move
  const drifting = playing && !reduceMotion && !held && inView;
  // motion's frame time counts from when this component mounted, not from page load like performance.now(),
  // so the rest check uses performance.now() too (mixing them added a couple of seconds to every pause)
  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    // glide on after a drag, slowing down
    if (track && !dragging && Math.abs(fling.current) > 20) {
      track.scrollLeft += (fling.current * Math.min(delta, 50)) / 1000;
      fling.current *= Math.exp(-6 * (delta / 1000));
      if (Math.abs(fling.current) <= 20) rest();
      return;
    }
    const width = count * stepWidth();
    if (!drifting || !track || !width || performance.now() < restUntil.current) return;
    let next = track.scrollLeft + (Math.min(delta, 50) * DRIFT_SPEED) / 1000;
    if (next >= 2 * width) next -= width;
    track.scrollLeft = next;
  });

  const controls = (
    <div className="flex shrink-0 gap-2.5">
      <button type="button" aria-label="Previous brand" onClick={() => step(-1)} className={controlClass}>
        <ArrowIcon flip />
      </button>
      {!reduceMotion && (
        <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => {
            restUntil.current = 0;
            setPlaying((value) => !value);
          }} className={controlClass}>
          {playing ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>
              <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>
              <path d="M5 2.5v13l11-6.5z" />
            </svg>
          )}
        </button>
      )}
      <button type="button" aria-label="Next brand" onClick={() => step(1)} className={controlClass}>
        <ArrowIcon />
      </button>
    </div>
  );

  return (
    <>
      {controlsSlot?.(controls)}
      <div>
        <ul
          // hovering or focusing the cards pauses the drift; the dots below don't
          onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
          onBlur={() => setHeld(false)}
          ref={trackRef}
          onScroll={handleScroll}
          onTouchStart={rest}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={rest}
          tabIndex={0}
          aria-label="Restaurant brands we've served"
          className={cn(
            "flex gap-3.5 overflow-x-auto [--pad:1.25rem] [scrollbar-width:none] focus-visible:outline-3 focus-visible:outline-ink sm:gap-6 sm:[--pad:2rem] lg:[--pad:3rem] xl:[--pad:4rem] [&::-webkit-scrollbar]:hidden px-[max(var(--pad),calc((100%-var(--width))/2+var(--pad)))] scroll-px-[max(var(--pad),calc((100%-var(--width))/2+var(--pad)))]",
            // snap only when stopped with the pause button (or reduce motion), so hovering never jerks the cards
            (!playing || reduceMotion) && !dragging && "snap-x snap-mandatory",
            dragging ? "cursor-grabbing select-none" : "cursor-grab",
          )}
        >
          {/* three copies: the outer two are only there so the loop has no end */}
          {[0, 1, 2].map((copy) =>
            studies.map((study, index) => (
              <li
                key={`${copy}-${study.brand}`}
                aria-label={copy === 1 ? study.brand : undefined}
                aria-hidden={copy !== 1 || index !== active || undefined}
                className="shrink-0 basis-[calc(100%-1.625rem)] snap-start sm:basis-[min(65rem,100%)]"
              >
                <CaseStudyCard {...study} />
              </li>
            )),
          )}
        </ul>

        <div className="mt-5.5 flex justify-center gap-1">
          {studies.map((study, index) => (
            <button
              key={study.brand}
              type="button"
              aria-label={`Show ${study.brand}`}
              aria-current={index === active}
              onClick={() => scrollToCard(count + index)}
              className="grid size-9 cursor-pointer place-items-center"
            >
              <span className={cn("h-2.5 rounded-full transition-[width,background-color] duration-300", index === active ? "w-8 bg-ink" : "w-2.5 bg-ink/35")} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default CaseStudySlider;
