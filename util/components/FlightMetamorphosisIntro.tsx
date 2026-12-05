"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import {
  AnimatePresence,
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
const VERTICAL_COVER_FOCUS = 0.48;
const PRELOADER_SESSION_KEY = "celestra_prologue_ready";
const PRELOAD_READY_TARGET = 32;
const LOADER_MIN_MS = 1200;
const LOADER_MAX_MS = 2500;
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const REDUCED_MOTION_HERO_FRAME = "/motion/flight/frame_0028.webp";

const getFrameSrc = (index: number) =>
  `/motion/flight/frame_${String(index + 1).padStart(4, "0")}.webp`;

type StoryBeat = {
  id: string;
  kicker: string;
  headlineLead: string;
  headlineItalic: string;
  headlineTail?: string;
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
    headlineLead: "Every breakthrough begins on ",
    headlineItalic: "paper",
    headlineTail: ".",
    body: "A single fold. An open sky. Scroll to ignite the metamorphosis.",
    range: [0, 0.01, 0.17, 0.23],
    startsVisible: true,
  },
  {
    id: "02",
    kicker: "02 · Engineering",
    headlineLead: "Built from the ",
    headlineItalic: "inside out",
    headlineTail: ".",
    body: "Precision ribs, turbine core, and curiosity locking into place.",
    range: [0.2, 0.27, 0.43, 0.49],
  },
  {
    id: "03",
    kicker: "03 · Metamorphosis",
    headlineLead: "Where ideas take ",
    headlineItalic: "form",
    headlineTail: ".",
    body: "Workshops, arenas, and engineers converging in exact harmony.",
    range: [0.46, 0.53, 0.69, 0.75],
  },
  {
    id: "04",
    kicker: "04 · Celestra '27",
    headlineLead: "Ready for ",
    headlineItalic: "liftoff",
    headlineTail: ".",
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
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
    >
      <p className="label-kicker !text-[10px] text-cel-blue md:!text-xs">
        {beat.kicker}
      </p>
      <h2 className="font-display mt-2 text-[1.75rem] leading-[1.04] text-cel-charcoal sm:text-4xl md:mt-5 md:text-5xl lg:text-6xl">
        {beat.headlineLead}
        <em className="italic font-normal text-cel-deep">
          {beat.headlineItalic}
        </em>
        {beat.headlineTail}
      </h2>
      <p className="mt-2 max-w-md text-[13px] leading-relaxed text-cel-charcoal/75 sm:text-sm md:mt-5 md:text-base">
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
  const offsetY = (cssHeight - drawH) * VERTICAL_COVER_FOCUS;

  ctx.clearRect(0, 0, cssWidth, cssHeight);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export default function FlightMetamorphosisIntro() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(1);
  const [showPreloader, setShowPreloader] = useState(true);
  const [loadPct, setLoadPct] = useState(0);

  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const loadedRef = useRef<boolean[]>(Array(TOTAL_FRAMES).fill(false));
  const loadedCountRef = useRef<number>(0);
  const loaderStartRef = useRef<number>(0);
  const loaderDismissedRef = useRef<boolean>(false);
  const dismissTimerRef = useRef<number | null>(null);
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

      // Keep desktop seal pinned directly over the source frame's lower-right watermark
      if (sealRef.current) {
        const scale = Math.max(
          rect.width / SOURCE_WIDTH,
          rect.height / SOURCE_HEIGHT
        );
        const drawW = SOURCE_WIDTH * scale;
        const drawH = SOURCE_HEIGHT * scale;
        const offsetX = (rect.width - drawW) / 2;
        const offsetY = (rect.height - drawH) * VERTICAL_COVER_FOCUS;
        sealRef.current.style.setProperty(
          "--seal-x",
          `${offsetX + WATERMARK_NORM_X * drawW}px`
        );
        sealRef.current.style.setProperty(
          "--seal-y",
          `${offsetY + WATERMARK_NORM_Y * drawH}px`
        );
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

  // Session-scoped smart preloader gate & hard safety cap
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      loaderDismissedRef.current = true;
      const frameId = requestAnimationFrame(() => {
        setShowPreloader(false);
      });
      return () => cancelAnimationFrame(frameId);
    }

    loaderStartRef.current = performance.now();
    const safetyTimer = window.setTimeout(() => {
      if (loaderDismissedRef.current) return;
      loaderDismissedRef.current = true;
      try {
        window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
      setLoadPct(100);
      setShowPreloader(false);
    }, LOADER_MAX_MS);

    return () => {
      window.clearTimeout(safetyTimer);
      if (dismissTimerRef.current !== null) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, [prefersReduced]);

  // Lock page scroll while preloader curtain is active
  useEffect(() => {
    if (!showPreloader || prefersReduced) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showPreloader, prefersReduced]);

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
          loadedCountRef.current += 1;

          if (!loaderDismissedRef.current) {
            const pct = Math.min(
              100,
              Math.round((loadedCountRef.current / PRELOAD_READY_TARGET) * 100)
            );
            setLoadPct(pct);

            if (loadedCountRef.current >= PRELOAD_READY_TARGET) {
              loaderDismissedRef.current = true;
              const elapsed = performance.now() - loaderStartRef.current;
              const remainingWait = Math.max(0, LOADER_MIN_MS - elapsed);
              dismissTimerRef.current = window.setTimeout(() => {
                if (cancelled) return;
                try {
                  window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
                } catch {
                  // Ignore storage restrictions
                }
                setShowPreloader(false);
              }, remainingWait);
            }
          }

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
      await loadSingle(0);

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

  // Map spring-smoothed scroll progress to frame index and active story beat
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReduced) return;
    const clamped = Math.min(1, Math.max(0, latest));

    const beatIndex = clamped < 0.23 ? 1 : clamped < 0.49 ? 2 : clamped < 0.75 ? 3 : 4;
    setActiveBeat((prev) => (prev === beatIndex ? prev : beatIndex));

    const nextIndex = Math.round(clamped * (TOTAL_FRAMES - 1));
    if (nextIndex === currentFrameRef.current) return;

    currentFrameRef.current = nextIndex;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      paintFrame(nextIndex);
    });
  });

  const handleSkipIntro = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const heroEl = document.getElementById("hero");
      if (!heroEl) return;
      e.preventDefault();
      heroEl.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    },
    [prefersReduced]
  );

  // Clean static fallback for prefers-reduced-motion users
  if (prefersReduced) {
    return (
      <section className="paper-dots relative min-h-[88svh] overflow-hidden border-b border-cel-charcoal/10 pt-28 pb-20 text-cel-charcoal">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label-kicker text-cel-blue">
              Vol. 27 · Silent Metamorphosis
            </p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] text-cel-charcoal md:text-6xl">
              Every breakthrough begins on{" "}
              <em className="italic font-normal text-cel-deep">paper</em>.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cel-charcoal/75">
              From a single fold to precision engineering — welcome to CELESTRA
              &rsquo;27 at IEI TKMCE.
            </p>
            <a href="#hero" className="cta-pill mt-8">
              Enter symposium
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <div className="flex justify-center md:col-span-6 md:justify-end">
            <div className="img-offset relative aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-cel-charcoal/20 bg-cel-deep">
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
                className="pointer-events-none absolute z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-cel-cream/25 bg-cel-charcoal/95 shadow-[4px_4px_0_0_var(--cel-yellow)]"
              >
                <CelestraKineticMark
                  className="h-11 w-11 text-cel-yellow"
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
    <>
      {/* Smart Progress-Driven Editorial Preloader Curtain (once per session) */}
      <AnimatePresence>
        {showPreloader && (
          <motion.div
            key="celestra-preloader"
            role="status"
            aria-live="polite"
            aria-label="Preparing CELESTRA '27 flight sequence"
            initial={{ y: 0, opacity: 1 }}
            exit={{
              y: "-100%",
              transition: { duration: 0.72, ease: EDITORIAL_EASE },
            }}
            className="grain fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-cel-charcoal px-6 text-cel-cream"
          >
            <CelestraKineticMark
              durationSec={6}
              className="h-20 w-20 text-cel-yellow md:h-24 md:w-24"
            />
            <p className="label-kicker mt-7 !text-[10px] text-cel-yellow">
              Vol. 27 · IEI TKMCE
            </p>
            <p className="font-display mt-2 text-3xl tracking-tight text-cel-cream md:text-4xl">
              CELESTRA{" "}
              <span className="italic tracking-[0.02em] text-cel-yellow">
                &rsquo;27
              </span>
            </p>
            <div className="mt-7 w-48">
              <div className="h-[2px] w-full overflow-hidden bg-cel-cream/15">
                <div
                  className="h-full bg-cel-yellow transition-[width] duration-200 ease-out"
                  style={{ width: `${Math.max(8, loadPct)}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-cel-cream/65">
                <span>Preparing flight</span>
                <span className="tabular-nums text-cel-yellow">
                  {String(loadPct).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        ref={containerRef}
        aria-label="CELESTRA '27 Flight Metamorphosis Introduction"
        className="relative h-[320vh] md:h-[360vh]"
      >
        <div className="paper-dots sticky top-0 h-[100svh] w-full overflow-hidden border-b border-cel-charcoal/10 text-cel-charcoal">
          <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between gap-2 px-5 pt-[5.25rem] pb-4 sm:px-6 md:grid md:grid-cols-12 md:grid-rows-[auto_1fr_auto] md:gap-x-12 md:gap-y-0 md:pt-24 md:pb-10">
            {/* Top Meta Row */}
            <div className="flex items-center justify-between gap-4 border-b border-cel-charcoal/15 pb-2 md:col-span-6 md:col-start-1 md:row-start-1 md:self-start md:pb-3.5">
              <p className="label-kicker !text-[10px] text-cel-deep sm:!text-[11px]">
                Vol. 27 · Prologue
              </p>
              <a
                href="#hero"
                onClick={handleSkipIntro}
                className="group/skip relative inline-flex min-h-9 items-center gap-1.5 px-1.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cel-charcoal/70 transition-colors hover:text-cel-deep"
              >
                <span className="border-b border-cel-charcoal/30 pb-0.5 transition-colors group-hover/skip:border-cel-deep">
                  Skip
                </span>
                <ArrowDown className="h-3 w-3 transition-transform duration-300 group-hover/skip:translate-y-0.5" />
              </a>
            </div>

            {/* Canvas Stage: Framed 4:5 Box on Mobile (zero side crop, watermark cropped cleanly, no corner logo), Museum 9:16 Portrait Plate on Desktop */}
            <div className="flex shrink-0 items-center justify-center py-1 md:col-span-6 md:col-start-7 md:row-span-3 md:row-start-1 md:h-full md:justify-end md:py-0">
              <div className="relative pr-2.5 pb-2.5 md:pr-[18px] md:pb-[18px]">
                {/* Architectural corner registration ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 -top-2.5 h-2.5 w-2.5 border-l border-t border-cel-charcoal/35 md:-left-3 md:-top-3 md:h-3 md:w-3"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 right-0 h-2.5 w-2.5 border-r border-t border-cel-charcoal/35 md:-top-3 md:right-[6px] md:h-3 md:w-3"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 bottom-0 h-2.5 w-2.5 border-b border-l border-cel-charcoal/35 md:-left-3 md:bottom-[6px] md:h-3 md:w-3"
                />

                <div
                  ref={canvasBoxRef}
                  className="relative aspect-[4/5] w-[min(74vw,300px,calc(43svh*0.8))] overflow-hidden border border-cel-charcoal/20 bg-cel-deep shadow-[10px_10px_0_0_var(--cel-yellow)] md:aspect-[9/16] md:h-[74svh] md:max-h-[740px] md:w-auto md:shadow-[18px_18px_0_0_var(--cel-yellow)]"
                >
                  <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="block h-full w-full"
                  />

                  {/* Desktop-only Kinetic CELESTRA Seal mapped directly over the 9:16 Gemini watermark (removed on mobile where 4:5 crop already hides it) */}
                  <div
                    ref={sealRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[var(--seal-x,83.5%)] top-[var(--seal-y,90.5%)] z-20 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-cel-cream/25 bg-cel-charcoal/95 shadow-[4px_4px_0_0_var(--cel-yellow)] md:flex"
                  >
                    <CelestraKineticMark
                      className="h-12 w-12 text-cel-yellow"
                      durationSec={16}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Active Synced Story Beats (Strictly below the box on Mobile, Left column middle on Desktop) */}
            <div className="relative min-h-[126px] flex-1 md:col-span-6 md:col-start-1 md:row-start-2 md:min-h-[260px]">
              {STORY_BEATS.map((beat) => (
                <BeatOverlay
                  key={beat.id}
                  beat={beat}
                  progress={smoothProgress}
                />
              ))}
            </div>

            {/* Bottom Progress Rail & Dynamic Beat Readout */}
            <div className="pt-1 md:col-span-6 md:col-start-1 md:row-start-3 md:self-end md:pt-2">
              <div className="flex items-center justify-between gap-4">
                <motion.span
                  style={{ opacity: scrollCueOpacity }}
                  className="label-kicker !text-[10px] text-cel-blue"
                >
                  Scroll to transform ↓
                </motion.span>
                <span className="font-display text-sm tracking-widest tabular-nums text-cel-charcoal">
                  {String(activeBeat).padStart(2, "0")}{" "}
                  <span className="text-cel-charcoal/35">/</span> 04
                </span>
              </div>
              <div className="mt-2.5 h-[2px] w-full bg-cel-charcoal/15 md:mt-3">
                <motion.div
                  aria-hidden="true"
                  className="h-full w-full origin-left bg-cel-deep"
                  style={{ scaleX: smoothProgress }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
