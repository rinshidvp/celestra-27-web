"use client";

import { useId } from "react";

type CelestraKineticMarkProps = {
  className?: string;
  /** Full rotation duration in seconds (default 16s editorial tempo) */
  durationSec?: number;
  ariaLabel?: string;
};

export default function CelestraKineticMark({
  className = "h-10 w-10 text-cel-yellow",
  durationSec = 16,
  ariaLabel = "CELESTRA kinetic brand mark",
}: CelestraKineticMarkProps) {
  const rawId = useId();
  const maskId = `cel-portal-mask-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="-40 -40 1080 1080"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={
        {
          "--cel-spin-dur": `${durationSec}s`,
        } as React.CSSProperties
      }
    >
      <defs>
        {/* Optical portal mask: rotates with the slashing star to keep its inner diamond cleanly transparent */}
        <mask id={maskId}>
          <rect x="-60" y="-60" width="1120" height="1120" fill="#ffffff" />
          <g className="cel-logo-spin-ccw">
            <polygon
              points="719,281 585,585 281,719 415,415"
              fill="#000000"
            />
          </g>
        </mask>
      </defs>

      {/* Parallelogram 1: Outer Hairline + Bold Skewed Frame (Clockwise) */}
      <g mask={`url(#${maskId})`}>
        <g className="cel-logo-spin-cw" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M 241 239 L 738 261 L 759 761 L 262 739 Z M 244 242 L 735 264 L 756 758 L 265 736 Z"
          />
          <path
            fillRule="evenodd"
            d="M 261 259 L 722 279 L 739 741 L 278 721 Z M 313 313 L 672 329 L 687 687 L 328 671 Z"
          />
        </g>
      </g>

      {/* Parallelogram 2: Slashing Rhombic Star (Counter-Clockwise) */}
      <g className="cel-logo-spin-ccw" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M 863 137 L 641 641 L 137 863 L 359 359 Z M 719 281 L 585 585 L 281 719 L 415 415 Z"
        />
      </g>

      {/* Anchored Central Core Diamond */}
      <g className="cel-logo-core-pulse" fill="currentColor">
        <polygon points="582,418 533,533 418,582 467,467" />
      </g>
    </svg>
  );
}
