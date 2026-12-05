"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

type MarqueeToken = {
  text: string;
  italic?: boolean;
};

const MARQUEE_TOKENS: MarqueeToken[] = [
  { text: "Silent Metamorphosis", italic: true },
  { text: "Vol. 27 · IEI TKMCE" },
  { text: "Workshops & Labs", italic: true },
  { text: "Kollam · Kerala" },
  { text: "Arenas & Hackathons", italic: true },
  { text: "Engineering × Imagination" },
];

function MarqueeSequence() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {MARQUEE_TOKENS.map((token, idx) => (
        <span key={`${token.text}-${idx}`} className="inline-flex items-center gap-8">
          <span
            className={
              token.italic
                ? "font-display text-xl italic text-cel-charcoal md:text-2xl"
                : "text-[11px] font-semibold uppercase tracking-[0.32em] text-cel-deep"
            }
          >
            {token.text}
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rotate-45 bg-cel-yellow ring-1 ring-cel-charcoal/30"
          />
        </span>
      ))}
    </div>
  );
}

export default function EditorialMarquee() {
  const prefersReduced = useReducedMotion();
  const basePercent = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 260,
  });

  const directionRef = useRef<number>(-1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;

    const vel = smoothVelocity.get();
    if (vel > 120) directionRef.current = -1;
    else if (vel < -120) directionRef.current = 1;

    // Gentle ambient drift + subtle scroll-velocity boost (in % of single track width per sec)
    const velocityFactor = Math.min(Math.abs(vel) / 1000, 3.2);
    const step =
      directionRef.current * (2.6 + velocityFactor * 4.5) * (delta / 1000);

    let next = basePercent.get() + step;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    basePercent.set(next);
  });

  const x = useTransform(basePercent, (v) => `${v}%`);

  if (prefersReduced) {
    return (
      <div
        aria-label="CELESTRA '27 Highlights"
        className="border-b border-cel-charcoal/12 bg-cel-off py-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 text-center">
          {MARQUEE_TOKENS.map((token) => (
            <span
              key={token.text}
              className={
                token.italic
                  ? "font-display text-lg italic text-cel-charcoal"
                  : "text-[11px] font-semibold uppercase tracking-[0.28em] text-cel-deep"
              }
            >
              {token.text}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="CELESTRA '27 Editorial Ticker"
      className="relative overflow-hidden border-b border-cel-charcoal/12 bg-cel-off py-5 select-none"
    >
      {/* Subtle paper edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cel-off to-transparent md:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cel-off to-transparent md:w-24"
      />

      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <MarqueeSequence />
        <MarqueeSequence />
      </motion.div>
    </div>
  );
}
