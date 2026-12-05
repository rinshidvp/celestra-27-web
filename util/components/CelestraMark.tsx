"use client";

import { useId } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";

type CelestraMarkProps = {
  className?: string;
  mode?: "static" | "hover" | "orbit" | "scroll";
  scrollProgress?: MotionValue<number>;
  scrollRange?: [number, number];
  decorative?: boolean;
};

export default function CelestraMark({
  className = "h-8 w-8",
  mode = "static",
  scrollProgress,
  scrollRange = [-24, 72],
  decorative = false,
}: CelestraMarkProps) {
  const rawId = useId();
  const maskId = `cel-portal-${rawId.replace(/:/g, "")}`;
  const prefersReduced = useReducedMotion();
  const fallbackProgress = useMotionValue(0);
  const progress = scrollProgress ?? fallbackProgress;

  const cwTransform = useTransform(
    progress,
    [0, 1],
    [`rotate(${scrollRange[0]} 500 500)`, `rotate(${scrollRange[1]} 500 500)`]
  );

  const ccwTransform = useTransform(
    progress,
    [0, 1],
    [`rotate(${-scrollRange[0]} 500 500)`, `rotate(${-scrollRange[1]} 500 500)`]
  );

  const isScrollMode = mode === "scroll" && Boolean(scrollProgress) && !prefersReduced;
  const modeClass =
    prefersReduced || mode === "static" || mode === "scroll"
      ? ""
      : mode === "orbit"
        ? "cel-mark-orbit"
        : "cel-mark-hover";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-40 -40 1080 1080"
      fill="none"
      className={`${modeClass} ${className}`.trim()}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "CELESTRA brand mark"}
      aria-hidden={decorative ? "true" : undefined}
    >
      <defs>
        <mask id={maskId}>
          <rect x="-60" y="-60" width="1120" height="1120" fill="#ffffff" />
          {isScrollMode ? (
            <motion.g transform={ccwTransform}>
              <polygon
                points="719,281 585,585 281,719 415,415"
                fill="#000000"
              />
            </motion.g>
          ) : (
            <g className="cel-mark-ccw">
              <polygon
                points="719,281 585,585 281,719 415,415"
                fill="#000000"
              />
            </g>
          )}
        </mask>
      </defs>

      {/* Parallelogram 1: Outer Hairline + Bold Skewed Frame (Clockwise) */}
      <g mask={`url(#${maskId})`}>
        {isScrollMode ? (
          <motion.g transform={cwTransform} fill="currentColor">
            <path
              fillRule="evenodd"
              d="M 241 239 L 738 261 L 759 761 L 262 739 Z M 244 242 L 735 264 L 756 758 L 265 736 Z"
            />
            <path
              fillRule="evenodd"
              d="M 261 259 L 722 279 L 739 741 L 278 721 Z M 313 313 L 672 329 L 687 687 L 328 671 Z"
            />
          </motion.g>
        ) : (
          <g className="cel-mark-cw" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M 241 239 L 738 261 L 759 761 L 262 739 Z M 244 242 L 735 264 L 756 758 L 265 736 Z"
            />
            <path
              fillRule="evenodd"
              d="M 261 259 L 722 279 L 739 741 L 278 721 Z M 313 313 L 672 329 L 687 687 L 328 671 Z"
            />
          </g>
        )}
      </g>

      {/* Parallelogram 2: Slashing Rhombic Star (Counter-Clockwise) */}
      {isScrollMode ? (
        <motion.g transform={ccwTransform} fill="currentColor">
          <path
            fillRule="evenodd"
            d="M 863 137 L 641 641 L 137 863 L 359 359 Z M 719 281 L 585 585 L 281 719 L 415 415 Z"
          />
        </motion.g>
      ) : (
        <g className="cel-mark-ccw" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M 863 137 L 641 641 L 137 863 L 359 359 Z M 719 281 L 585 585 L 281 719 L 415 415 Z"
          />
        </g>
      )}

      {/* Core Concentric Diamond anchored at (500, 500) */}
      <g className="cel-mark-core" fill="currentColor">
        <polygon points="582,418 533,533 418,582 467,467" />
      </g>
    </svg>
  );
}
