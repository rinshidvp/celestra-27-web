"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import CelestraKineticMark from "./CelestraKineticMark";

const TOTAL_FRAMES = 96;
const SOURCE_WIDTH = 720;
const SOURCE_HEIGHT = 1280;
const WATERMARK_NORM_X = 0.835;
const WATERMARK_NORM_Y = 0.905;
const REDUCED_MOTION_HERO_FRAME = "/motion/flight/frame_0028.webp";

const getFrameSrc = (index: number) =>
  `/motion/flight/frame_${String(index + 1).padStart(4, "0")}.webp`;

type StoryBeat = {
  id: string;
  kicker: string;
  headline: string;
  body: string;
  /** [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] in scroll progress 0..1 */
  range: [number, number, number, number];
  startsVisible?: boolean;
  staysVisible?: boolean;
};

const STORY_BEATS: StoryBeat[] = [
  {
    id: "01",
    kicker: "01 · Imagination",
    headline: "Every breakthrough begins on paper.",
    body: "A single fold. An open sky. Scroll to ignite.",
    range: [0, 0.01, 0.17, 0.23],
    startsVisible: true,
  },
  {
    id: "02",
    kicker: "02 · Engineering",
    headline: "Built from the inside out.",
    body: "Precision ribs, turbine core, and curiosity locking into place.",
    range: [0.2, 0.27, 0.43, 0.49],
  },
  {
    id: "03",
    kicker: "03 · Metamorphosis",
    headline: "Where ideas take form.",
    body: "Twenty workshops, arenas, and minds engineered in sync.",
    range: [0.46, 0.53, 0.69, 0.75],
  },
  {
    id: "04",
    kicker: "04 · Celestra '27",
    headline: "Ready for liftoff.",
    body: "IEI TKMCE · Continue scrolling to enter the symposium.",
    range: [0.72, 0.79, 0.99, 1],
    staysVisible: true,
  },
];

function BeatOverlay({
  beat,
  progress,
}: {
  beat: StoryBeat;
  progress: MotionValue<number>;
}) {
  const [inStart, inEnd, outStart, outEnd] = beat.range;

  const opacity = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [
      beat.startsVisible ? 1 : 0,
      1,
      1,
      beat.staysVisible ? 1 : 0,
    ]
  );

  const y = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [
      beat.startsVisible ? 0 : 18,
      0,
      0,
      beat.staysVisible ? 0 : -14,
    ]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-x-0 bottom-0 pr-20 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:pr-0"
    >
      <p className="label-kicker text-cel-yellow">{beat.kicker}</p>
      <h2 className="font-display mt-3 text-3xl leading-[1.02] text-cel-cream sm:text-4xl md:mt-5 md:text-5xl lg:text-6xl">
        {beat.headline}
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-cel-cream/90 md:mt-5 md:text-base">
        {beat.body}
      </p>
    </motion.div>
  );
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cssWidth: number,
  cssHeight: number
) {
  if (!img.naturalWidth || !img.naturalHeight || !cssWidth || !cssHeight) return;
  const scale = Math.max(
    cssWidth / img.naturalWidth,
    cssHeight / img.naturalHeight
  );
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const offsetX = (cssWidth - drawW) / 2;
  const offsetY = (cssHeight - drawH) / 2;

  ctx.clearRect(0, 0, cssWidth, cssHeight);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export default function FlightMetamorphosisIntro() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const loadedRef = useRef<boolean[]>(Array(TOTAL_FRAMES).fill(false));
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const canvasSizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });

  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  const paintFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height, dpr } = canvasSizeRef.current;
    if (!width || !height) return;

    // Pick exact frame if loaded, otherwise nearest loaded frame so it never flashes blank
    let resolvedIndex = -1;
    if (loadedRef.current[targetIndex]) {
      resolvedIndex = targetIndex;
    } else {
      for (let delta = 1; delta < TOTAL_FRAMES; delta++) {
        const back = targetIndex - delta;
        if (back >= 0 && loadedRef.current[back]) {
          resolvedIndex = back;
          break;
        }
        const fwd = targetIndex + delta;
        if (fwd < TOTAL_FRAMES && loadedRef.current[fwd]) {
          resolvedIndex = fwd;
          break;
        }
      }
    }

    if (resolvedIndex === -1) return;
    const img = imagesRef.current[resolvedIndex];
    if (!img) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCover(ctx, img, width, height);
  }, []);

  // Size HiDPI canvas cleanly on mount and resize
  useEffect(() => {
    if (prefersReduced) return;
    const box = canvasBoxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const syncCanvasSize = () => {
      const rect = box.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvasSizeRef.current = { width: rect.width, height: rect.height, dpr };

      // Position kinetic CELESTRA seal directly over the source frame's lower-right watermark
      if (sealRef.current) {
        const scale = Math.max(
          rect.width / SOURCE_WIDTH,
          rect.height / SOURCE_HEIGHT
        );
        const drawW = SOURCE_WIDTH * scale;
        const drawH = SOURCE_HEIGHT * scale;
        const offsetX = (rect.width - drawW) / 2;
        const offsetY = (rect.height - drawH) / 2;
        sealRef.current.style.left = `${offsetX + WATERMARK_NORM_X * drawW}px`;
        sealRef.current.style.top = `${offsetY + WATERMARK_NORM_Y * drawH}px`;
      }

      paintFrame(currentFrameRef.current);
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(box);
    window.addEventListener("resize", syncCanvasSize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncCanvasSize);
    };
  }, [prefersReduced, paintFrame]);

  // 2-Pass Progressive Preloader (Frame 0 -> Coarse every 4th -> Remaining)
  useEffect(() => {
    if (prefersReduced) return;
    let cancelled = false;

    const loadSingle = (index: number) =>
      new Promise<void>((resolve) => {
        if (cancelled || loadedRef.current[index]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[index] = img;
          loadedRef.current[index] = true;
          if (
            index === currentFrameRef.current ||
            index === 0
          ) {
            paintFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameSrc(index);
      });

    const runPreload = async () => {
      // Pass 1: First frame immediately for instant paint
      await loadSingle(0);

      // Pass 2: Coarse keyframes (every 4th frame + final frame) in small batches
      const coarseIndices: number[] = [];
      for (let i = 4; i < TOTAL_FRAMES; i += 4) {
        coarseIndices.push(i);
      }
      if (coarseIndices[coarseIndices.length - 1] !== TOTAL_FRAMES - 1) {
        coarseIndices.push(TOTAL_FRAMES - 1);
      }

      const loadInBatches = async (indices: number[], batchSize: number) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          if (cancelled) return;
          await Promise.all(
            indices.slice(i, i + batchSize).map((idx) => loadSingle(idx))
          );
        }
      };

      await loadInBatches(coarseIndices, 6);

      // Pass 3: Remaining intermediate frames
      const remaining: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!loadedRef.current[i]) remaining.push(i);
      }
      await loadInBatches(remaining, 6);
    };

    runPreload();

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReduced, paintFrame]);

  // Map spring-smoothed scroll progress to frame index
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReduced) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const nextIndex = Math.round(clamped * (TOTAL_FRAMES - 1));
    if (nextIndex === currentFrameRef.current) return;

    currentFrameRef.current = nextIndex;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      paintFrame(nextIndex);
    });
  });

  // Clean static fallback for prefers-reduced-motion users
  if (prefersReduced) {
    return (
      <section className="sky-field grain relative min-h-[88svh] overflow-hidden pt-28 pb-16 text-cel-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label-kicker text-cel-yellow">
              Vol. 27 · Silent Metamorphosis
            </p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] md:text-6xl">
              Every breakthrough begins on paper.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cel-cream/90">
              From a single fold to precision engineering — welcome to CELESTRA
              &rsquo;27 at IEI TKMCE.
            </p>
            <a href="#hero" className="cta-pill mt-8">
              Enter symposium
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <div className="flex justify-center md:col-span-6 md:justify-end">
            <div className="img-offset relative aspect-[9/16] w-full max-w-[320px] overflow-hidden bg-cel-deep">
              <Image
                src={REDUCED_MOTION_HERO_FRAME}
                alt="Origami paper airplane transforming into a precision aerospace craft"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 320px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                style={{ left: "83.5%", top: "90.5%" }}
                className="pointer-events-none absolute z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-cel-cream/25 bg-cel-charcoal/92 shadow-[4px_4px_0_0_var(--cel-yellow)]"
              >
                <CelestraKineticMark
                  className="h-10 w-10 text-cel-yellow"
                  durationSec={16}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="CELESTRA '27 Flight Metamorphosis Introduction"
      className="relative h-[320vh] md:h-[360vh]"
    >
      <div className="sky-field grain sticky top-0 h-[100svh] w-full overflow-hidden text-cel-cream">
        <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col md:grid md:grid-cols-12 md:items-center md:gap-12 md:px-6 md:pt-20 md:pb-10">
          {/* Canvas Stage: Full-bleed background on Mobile, Framed .img-offset Portrait on Desktop */}
          <div className="absolute inset-0 md:static md:order-2 md:col-span-6 md:flex md:h-full md:items-center md:justify-end">
            <div
              ref={canvasBoxRef}
              className="relative h-full w-full overflow-hidden bg-cel-deep md:h-[76svh] md:max-h-[760px] md:w-auto md:aspect-[9/16] md:shadow-[18px_18px_0_0_var(--cel-yellow)]"
            >
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="block h-full w-full"
              />
              {/* Editorial Kinetic CELESTRA Seal covering the source frame watermark */}
              <div
                ref={sealRef}
                aria-hidden="true"
                style={{ left: "83.5%", top: "90.5%" }}
                className="pointer-events-none absolute z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-cel-cream/25 bg-cel-charcoal/92 shadow-[4px_4px_0_0_var(--cel-yellow)] backdrop-blur-xs md:h-16 md:w-16"
              >
                <CelestraKineticMark
                  className="h-10 w-10 text-cel-yellow md:h-12 md:w-12"
                  durationSec={16}
                />
              </div>
              {/* Mobile-only top & bottom gradients for crisp typography legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#043a66]/65 to-transparent md:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-cel-charcoal/85 via-cel-charcoal/45 to-transparent md:hidden"
              />
            </div>
          </div>

          {/* Editorial Story Column: Bottom-anchored on Mobile, Left-column on Desktop */}
          <div className="relative z-10 flex h-full flex-col justify-between px-6 pt-24 pb-8 md:order-1 md:col-span-6 md:px-0 md:pt-0 md:pb-0">
            {/* Top Meta Row */}
            <div className="flex items-center justify-between gap-4">
              <p className="label-kicker !text-[11px] text-cel-cream/90">
                Vol. 27 · Prologue
              </p>
              <a
                href="#hero"
                className="inline-flex min-h-11 items-center gap-2 border border-cel-cream/35 bg-cel-charcoal/25 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-cel-cream backdrop-blur-xs transition-colors hover:border-cel-yellow hover:bg-cel-yellow hover:text-cel-charcoal"
              >
                Skip intro
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Active Synced Story Beats */}
            <div className="relative min-h-[168px] flex-1 md:min-h-[260px]">
              {STORY_BEATS.map((beat) => (
                <BeatOverlay
                  key={beat.id}
                  beat={beat}
                  progress={smoothProgress}
                />
              ))}
            </div>

            {/* Bottom Progress Rail & Scroll Prompt */}
            <div className="mt-6 pt-2 md:mt-0">
              <div className="flex items-center justify-between gap-4">
                <motion.span
                  style={{ opacity: scrollCueOpacity }}
                  className="label-kicker !text-[10px] text-cel-yellow"
                >
                  Scroll to transform ↓
                </motion.span>
                <span className="font-display text-xs tracking-widest text-cel-cream/80">
                  01 — 04
                </span>
              </div>
              <div className="mt-3 h-[2px] w-full bg-cel-cream/25">
                <motion.div
                  aria-hidden="true"
                  className="h-full w-full origin-left bg-cel-yellow"
                  style={{ scaleX: smoothProgress }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
