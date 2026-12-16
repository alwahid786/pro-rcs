"use client";

import { clientLogos } from "./data";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

// seconds for one full pass of the logo list
const LOOP_SECONDS = 60;
// how fast a fling slows down after release (per second)
const FLING_DECAY = 4;

/**
 * Auto-scrolling logo strip that can also be dragged or flung by mouse or touch.
 * The list is rendered twice, and x wraps by one list width, so it loops seamlessly.
 */
const LogoCarousel = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const loopWidth = useRef(0);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const velocity = useRef(0); // px per second, from dragging

  // width of one copy of the list
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => (loopWidth.current = track.scrollWidth / 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const wrap = (value: number) => {
    const width = loopWidth.current;
    if (!width) return value;
    return ((((value % width) + width) % width) - width) % width;
  };

  useAnimationFrame((_, delta) => {
    if (isDragging || !loopWidth.current) return;
    const seconds = delta / 1000;

    // coast after a fling, then hand back to the auto-scroll
    if (Math.abs(velocity.current) > 5) {
      x.set(wrap(x.get() + velocity.current * seconds));
      velocity.current *= Math.exp(-FLING_DECAY * seconds);
      return;
    }
    velocity.current = 0;

    if (isHovered || reduceMotion) return;
    x.set(wrap(x.get() - (loopWidth.current / LOOP_SECONDS) * seconds));
  });

  const handlePointerDown = (event: PointerEvent<HTMLUListElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPointerX.current = event.clientX;
    lastPointerTime.current = event.timeStamp;
    velocity.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (!isDragging) return;
    const dx = event.clientX - lastPointerX.current;
    const dt = Math.max(event.timeStamp - lastPointerTime.current, 1) / 1000;
    lastPointerX.current = event.clientX;
    lastPointerTime.current = event.timeStamp;
    x.set(wrap(x.get() + dx));
    // smoothed speed so the release fling feels natural
    velocity.current = velocity.current * 0.6 + (dx / dt) * 0.4;
  };

  const handlePointerUp = (event: PointerEvent<HTMLUListElement>) => {
    // holding still before letting go means no fling
    if (event.timeStamp - lastPointerTime.current > 100) velocity.current = 0;
    setIsDragging(false);
  };

  return (
    <div className="@container overflow-hidden mask-x-from-90% mask-x-to-100% sm:mask-x-from-85%">
      <motion.ul
        ref={trackRef}
        aria-label="Clients"
        style={{ x }}
        onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`flex w-max touch-pan-y select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {[0, 1].map((copy) =>
          clientLogos.map((logo) => (
            <li
              key={`${copy}-${logo.name}`}
              aria-hidden={copy === 1 || undefined}
              className="group flex h-72 w-[calc(100cqw/3)] shrink-0 items-center justify-center p-6 sm:h-84 sm:w-[25cqw] lg:w-[calc(100cqw/6)]"
            >
              <Image
                src={logo.src}
                alt={copy === 1 ? "" : logo.name}
                sizes="280px"
                draggable={false}
                className="pointer-events-none h-auto max-h-40 w-auto max-w-[85%] object-contain opacity-85 drop-shadow-[0_8px_18px_rgba(17,17,17,0.08)] transition-[opacity,scale] duration-300 ease-out group-hover:scale-110 group-hover:opacity-100 motion-reduce:group-hover:scale-100"
              />
            </li>
          )),
        )}
      </motion.ul>
    </div>
  );
};

export default LogoCarousel;
