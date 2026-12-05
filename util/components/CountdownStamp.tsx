"use client";

import { useEffect, useState } from "react";

/** Target opening date for CELESTRA '27 (update when official schedule is announced). */
export const SYMPOSIUM_DATE = "2027-02-08T09:00:00+05:30";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

function computeRemaining(targetMs: number): Remaining {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, ended: false };
}

export default function CountdownStamp({
  className = "",
}: {
  className?: string;
}) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const targetMs = new Date(SYMPOSIUM_DATE).getTime();
    const tick = () => setRemaining(computeRemaining(targetMs));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (remaining?.ended) {
    return (
      <div
        className={`relative inline-flex items-center gap-3 border border-cel-yellow/55 bg-[#043a66]/60 px-4 py-2.5 backdrop-blur-sm ${className}`.trim()}
      >
        <span className="h-2 w-2 rounded-full bg-cel-yellow" aria-hidden="true" />
        <span className="label-kicker !text-[10px] text-cel-yellow">
          Edition &rsquo;27 · Symposium Live
        </span>
      </div>
    );
  }

  const units = [
    {
      label: "Days",
      value: remaining ? String(remaining.days).padStart(2, "0") : "--",
    },
    {
      label: "Hrs",
      value: remaining ? String(remaining.hours).padStart(2, "0") : "--",
    },
    {
      label: "Min",
      value: remaining ? String(remaining.minutes).padStart(2, "0") : "--",
    },
    {
      label: "Sec",
      value: remaining ? String(remaining.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <div
      className={`relative border border-cel-cream/25 bg-[#043a66]/58 backdrop-blur-sm ${className}`.trim()}
      aria-label="Countdown to CELESTRA '27"
    >
      {/* Architectural corner registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-2 w-2 border-l border-t border-cel-yellow/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -top-px h-2 w-2 border-r border-t border-cel-yellow/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-2 w-2 border-b border-l border-cel-yellow/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b border-r border-cel-yellow/80"
      />

      <div className="flex items-center justify-between gap-3 border-b border-cel-cream/15 px-3 py-1.5 sm:px-4">
        <span className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.26em] text-cel-yellow sm:text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-cel-yellow" aria-hidden="true" />
          Liftoff Countdown
        </span>
        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-cel-cream/80 sm:text-[10px]">
          Feb &rsquo;27 · TKMCE
        </span>
      </div>

      <div className="grid grid-cols-4 divide-x divide-cel-cream/15">
        {units.map((unit) => (
          <div key={unit.label} className="px-2 py-2.5 text-center sm:px-4 sm:py-3">
            <span className="font-display block text-xl leading-none tabular-nums text-cel-cream sm:text-3xl">
              {unit.value}
            </span>
            <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-cel-cream/70 sm:tracking-[0.26em]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
