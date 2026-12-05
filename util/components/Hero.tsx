"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Cloud from "./Cloud";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TITLE_LETTERS = "CELESTRA".split("");

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked 3-depth parallax planes
  const farScrollY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const midScrollY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const leftCloudX = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const rightCloudX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const contentScrollY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // Smooth spring-damped cursor parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 80, damping: 24, mass: 0.5 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 80, damping: 24, mass: 0.5 });

  const farMouseX = useTransform(smoothMouseX, (v) => v * 10);
  const farMouseY = useTransform(smoothMouseY, (v) => v * 7);
  const midMouseX = useTransform(smoothMouseX, (v) => v * 22);
  const midMouseY = useTransform(smoothMouseY, (v) => v * 15);

  useEffect(() => {
    if (prefersReduced) return;

    const onMove = (event: MouseEvent) => {
      rawMouseX.set((event.clientX / window.innerWidth - 0.5) * 2);
      rawMouseY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced, rawMouseX, rawMouseY]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="sky-field grain relative min-h-[100svh] overflow-hidden text-cel-cream"
    >
      {/* Top atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#043a66]/55 to-transparent"
      />

      {/* Plane 1: Far depth (ghosted 27 numeral & luminous sun sphere) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={
          prefersReduced
            ? undefined
            : { x: farMouseX, y: farScrollY }
        }
      >
        <motion.div
          className="absolute inset-0"
          style={prefersReduced ? undefined : { y: farMouseY }}
        >
          <span className="editorial-num absolute -left-6 top-28 text-white md:left-8 md:top-32">
            27
          </span>
          <div className="float-c absolute right-[-8%] top-[12%] h-52 w-52 rounded-full bg-cel-yellow/85 blur-[2px] md:right-[10%] md:h-72 md:w-72" />
        </motion.div>
      </motion.div>

      {/* Plane 2: Mid depth (orbital ring, wireframe square & drifting clouds) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={
          prefersReduced
            ? undefined
            : { x: midMouseX, y: midScrollY }
        }
      >
        <motion.div
          className="absolute inset-0"
          style={prefersReduced ? undefined : { y: midMouseY }}
        >
          <motion.div
            className="absolute right-[12%] top-[18%] h-60 w-60 rounded-full border border-cel-cream/30 md:right-[18%] md:h-80 md:w-80"
            style={prefersReduced ? undefined : { rotate: ringRotate }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cel-yellow" />
          </motion.div>

          <motion.div
            className="absolute -left-12 top-44 md:top-48"
            style={prefersReduced ? undefined : { x: leftCloudX }}
          >
            <Cloud className="cloud-slow w-56 opacity-40 md:w-72" />
          </motion.div>

          <motion.div
            className="absolute -right-16 top-[46%]"
            style={prefersReduced ? undefined : { x: rightCloudX }}
          >
            <Cloud className="cloud-slow w-64 opacity-40 md:w-96" />
          </motion.div>

          <Cloud className="absolute bottom-[6%] left-[2%] w-44 opacity-25 md:bottom-[10%] md:left-[6%] md:w-64" />
          <div className="float-a absolute left-[10%] top-[34%] hidden h-20 w-20 rotate-12 border border-cel-cream/25 lg:block" />
          <div className="absolute bottom-[12%] right-[28%] h-3 w-3 rounded-full bg-cel-yellow" />
        </motion.div>
      </motion.div>

      {/* Plane 3: Foreground Editorial Masthead */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 md:justify-between md:pb-20 md:pt-36"
        style={
          prefersReduced
            ? undefined
            : { y: contentScrollY, opacity: contentOpacity }
        }
      >
        <div>
          <motion.div
            className="flex items-start justify-between gap-6"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          >
            <p className="label-kicker max-w-[16rem] text-cel-cream">
              Vol. 27 · IEI TKMCE
              <span className="mt-2 block tracking-[0.2em] text-cel-cream/90">
                A technical symposium
              </span>
            </p>
            <p className="hidden max-w-[14rem] text-right text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-cel-cream/90 md:block">
              TKM College of Engineering
              <br />
              Kollam, Kerala
            </p>
          </motion.div>

          {/* Editorial hairline drawing across the top colophon */}
          <motion.div
            aria-hidden="true"
            className="mt-6 h-px w-full origin-left bg-cel-cream/25"
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.05, delay: 0.15, ease: EDITORIAL_EASE }}
          />
        </div>

        <div className="mt-12 md:mt-0">
          {/* Masked Curtain Typography Reveal */}
          <h1
            className="font-display hero-title text-cel-cream"
            aria-label="CELESTRA '27"
          >
            <span
              aria-hidden="true"
              className="inline-flex flex-wrap items-baseline"
            >
              <span className="inline-flex overflow-hidden py-[0.04em]">
                {TITLE_LETTERS.map((letter, idx) => (
                  <motion.span
                    key={`${letter}-${idx}`}
                    className="inline-block will-change-transform"
                    initial={prefersReduced ? false : { y: "108%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.08 + idx * 0.045,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
              <span className="ml-2 inline-block overflow-hidden py-[0.04em] align-top sm:ml-4 md:ml-6">
                <motion.span
                  className="hero-year inline-block text-cel-yellow will-change-transform"
                  initial={prefersReduced ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.46,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  &rsquo;27
                </motion.span>
              </span>
            </span>
          </h1>

          <div className="mt-8 flex max-w-4xl flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
            <motion.p
              className="max-w-md text-base leading-relaxed text-cel-cream/95 md:text-lg"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.56, ease: EDITORIAL_EASE }}
            >
              Where innovation meets excellence. South India&apos;s premier technical
              symposium, powered by IEI TKMCE.
            </motion.p>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.68, ease: EDITORIAL_EASE }}
            >
              <Link href="/events" className="cta-pill justify-center">
                Register
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/competitions"
                className="cta-ghost justify-center text-cel-cream"
              >
                Competitions
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Subtle Scroll Cue */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 z-20 hidden items-center gap-3 md:flex"
          style={{ opacity: cueOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EDITORIAL_EASE }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-cel-cream/80">
            Scroll
          </span>
          <span className="relative h-px w-10 overflow-hidden bg-cel-cream/25">
            <motion.span
              className="absolute inset-y-0 left-0 w-1/2 bg-cel-yellow"
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </span>
        </motion.div>
      )}
    </section>
  );
}
