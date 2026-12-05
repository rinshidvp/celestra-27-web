"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type MetricItem = {
  index: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
};

const METRICS: MetricItem[] = [
  {
    index: "01",
    target: 3000,
    suffix: "+",
    label: "Participants",
    caption: "Engineers & makers across South India",
  },
  {
    index: "02",
    target: 20,
    suffix: "+",
    label: "Events",
    caption: "Workshops, talks & arenas",
  },
  {
    index: "03",
    target: 2,
    prefix: "₹",
    suffix: "L+",
    label: "Prize Pool",
    caption: "Cash honours & recognition",
  },
  {
    index: "04",
    target: 48,
    suffix: "hrs",
    label: "Non-Stop",
    caption: "Continuous building & competition",
  },
];

function MetricCounter({
  item,
  index,
  inView,
  prefersReduced,
}: {
  item: MetricItem;
  index: number;
  inView: boolean;
  prefersReduced: boolean | null;
}) {
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    if (prefersReduced || !inView) return;

    const controls = animate(0, item.target, {
      duration: 1.45,
      delay: index * 0.1,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, prefersReduced, item.target, index]);

  const shownValue = prefersReduced ? item.target : displayValue;
  const fullText = `${item.prefix ?? ""}${item.target}${item.suffix ?? ""}`;
  const currentText = `${item.prefix ?? ""}${shownValue}${item.suffix ?? ""}`;

  return (
    <motion.div
      className="group relative pt-6 md:pl-8 md:pt-0 md:first:pl-0"
      initial={prefersReduced ? false : { opacity: 0, y: 22 }}
      animate={inView || prefersReduced ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: 0.8,
        delay: index * 0.09,
        ease: EDITORIAL_EASE,
      }}
    >
      {/* Drawing vertical hairline between desktop columns */}
      {index > 0 && (
        <motion.span
          aria-hidden="true"
          className="hidden md:block absolute left-0 top-1 bottom-1 w-px origin-top bg-cel-charcoal/15"
          initial={prefersReduced ? false : { scaleY: 0 }}
          animate={inView || prefersReduced ? { scaleY: 1 } : undefined}
          transition={{
            duration: 0.9,
            delay: 0.1 + index * 0.08,
            ease: EDITORIAL_EASE,
          }}
        />
      )}

      <div className="flex items-center justify-between gap-2">
        <p className="label-kicker text-cel-deep">{item.label}</p>
        <span className="font-display text-xs text-cel-charcoal/40">
          {item.index}
        </span>
      </div>

      <p
        className="font-display mt-3 text-5xl leading-none tabular-nums text-cel-charcoal transition-colors duration-300 group-hover:text-cel-deep md:text-6xl"
        aria-label={`${fullText} ${item.label}`}
      >
        <span aria-hidden="true">{currentText}</span>
      </p>

      <p className="mt-3 text-xs leading-relaxed text-cel-charcoal/70">
        {item.caption}
      </p>

      <span
        aria-hidden="true"
        className="mt-5 block h-[2px] w-8 origin-left bg-cel-charcoal/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-16 group-hover:bg-cel-deep"
      />
    </motion.div>
  );
}

export default function MetricsBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative border-b border-cel-charcoal/12 bg-cel-cream text-cel-charcoal"
    >
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-16 md:pt-14 md:pb-24">
        {/* Archival edition strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-cel-charcoal/12 pb-4">
          <span className="label-kicker !text-[10px] text-cel-deep">
            Edition &rsquo;27 · Archival Record
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cel-charcoal/60">
            TKM College of Engineering · Kollam
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4 md:gap-8">
          {METRICS.map((item, index) => (
            <MetricCounter
              key={item.label}
              item={item}
              index={index}
              inView={inView}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
