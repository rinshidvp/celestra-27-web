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
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const METRICS: MetricItem[] = [
  { target: 3000, suffix: "+", label: "Participants" },
  { target: 20, suffix: "+", label: "Events" },
  { target: 2, prefix: "₹", suffix: "L+", label: "Prize Pool" },
  { target: 48, suffix: "hrs", label: "Non-Stop" },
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
      className="relative md:pl-8 md:first:pl-0"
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

      <p className="label-kicker text-cel-deep">{item.label}</p>
      <p
        className="font-display mt-3 text-5xl leading-none tabular-nums md:text-6xl"
        aria-label={`${fullText} ${item.label}`}
      >
        <span aria-hidden="true">{currentText}</span>
      </p>
    </motion.div>
  );
}

export default function MetricsBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-cel-charcoal/10 bg-cel-cream text-cel-charcoal"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4 md:gap-8 md:py-20">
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
    </section>
  );
}
