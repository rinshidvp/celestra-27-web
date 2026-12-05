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
import CelestraMark from "./CelestraMark";
import CountdownStamp from "./CountdownStamp";
import CloudHorizon from "./CloudHorizon";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TITLE_LETTERS = "CELESTRA".split("");

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked celestial instrument motion
  const astrolabeY = useTransform(scrollYProgress, [0, 1], [-18, 48]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-16, 44]);
  const innerRingRotate = useTransform(scrollYProgress, [0, 1], [18, -36]);

  // Smooth spring-damped cursor parallax (pointer: fine desktop only)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 75, damping: 26, mass: 0.5 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 75, damping: 26, mass: 0.5 });

  const astrolabeMouseX = useTransform(smoothMouseX, (v) => v * 16);
  const astrolabeMouseY = useTransform(smoothMouseY, (v) => v * 12);

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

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
      className="sky-field-hero-cont grain relative min-h-[100svh] overflow-hidden text-cel-cream"
    >
      {/* Seamless atmospheric continuation from Prologue bottom (#043a66) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#043a66] via-[#043a66]/55 to-transparent"
      />

      {/* Subtle architectural Swiss grid hairlines (desktop atmosphere) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl px-6 md:block"
      >
        <div className="relative h-full w-full border-x border-cel-cream/[0.07]">
          <span className="absolute inset-y-0 left-1/2 w-px bg-cel-cream/[0.05]" />
        </div>
      </div>

      {/* Foreground Editorial Composition */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-20 pt-22 sm:px-6 md:pb-32 md:pt-32">
        {/* Top Archival Colophon Bar */}
        <div>
          <motion.div
            className="flex items-end justify-between gap-4"
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          >
            <div>
              <p className="label-kicker !text-[10px] text-cel-cream sm:!text-xs">
                Vol. 27 · IEI TKMCE
              </p>
              <p className="mt-1 hidden text-[11px] font-medium uppercase tracking-[0.22em] text-cel-cream/75 md:block">
                A technical symposium
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cel-cream/90 sm:text-xs">
                <span className="md:hidden">Feb &rsquo;27 · Kollam</span>
                <span className="hidden md:inline">TKM College of Engineering</span>
              </p>
              <p className="mt-1 hidden font-mono text-[11px] tracking-[0.18em] text-cel-yellow/90 md:block">
                8.9142° N · 76.6319° E
              </p>
            </div>
          </motion.div>

          {/* Drawing Editorial Hairline */}
          <motion.div
            aria-hidden="true"
            className="mt-4 h-px w-full origin-left bg-cel-cream/25 md:mt-5"
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.08, ease: EDITORIAL_EASE }}
          />
        </div>

        {/* Centerpiece Exhibition Stage */}
        <div className="my-auto py-6 md:flex md:items-center md:justify-between md:gap-8 md:py-10 lg:gap-12">
          {/* Mobile-only Sculptural Celestial Astrolabe Crest (zero text collision) */}
          <motion.div
            aria-hidden="true"
            className="mb-6 flex flex-col items-center md:hidden"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.06, ease: EDITORIAL_EASE }}
          >
            <div className="flex w-full items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cel-cream/25" />
              <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
                <div className="absolute inset-2 rounded-full bg-cel-yellow/20 blur-xl" />
                <div className="absolute inset-0 rounded-full border border-cel-cream/25">
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cel-yellow" />
                  <span className="absolute -bottom-1 left-1/2 h-2 w-px -translate-x-1/2 bg-cel-cream/50" />
                  <span className="absolute -left-1 top-1/2 h-px w-2 -translate-y-1/2 bg-cel-cream/50" />
                  <span className="absolute -right-1 top-1/2 h-px w-2 -translate-y-1/2 bg-cel-cream/50" />
                </div>
                <div className="absolute inset-3.5 rounded-full border border-cel-cream/12" />
                <CelestraMark
                  mode="orbit"
                  decorative
                  className="h-16 w-16 text-cel-yellow sm:h-20 sm:w-20"
                />
              </div>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cel-cream/25" />
            </div>

            <p className="mt-3 font-mono text-[10px] tracking-[0.22em] text-cel-cream/70">
              8.9142° N · 76.6319° E
            </p>
          </motion.div>

          {/* Monumental Single-Line Masthead Lockup */}
          <div className="min-w-0 text-center md:text-left">
            <motion.h1
              className="font-display hero-title text-cel-cream"
              aria-label="CELESTRA '27"
              initial={prefersReduced ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <span
                aria-hidden="true"
                className="inline-flex flex-nowrap items-baseline whitespace-nowrap"
              >
                <span className="inline-flex overflow-clip py-[0.06em]">
                  {TITLE_LETTERS.map((letter, idx) => (
                    <motion.span
                      key={`${letter}-${idx}`}
                      className="inline-block will-change-transform"
                      variants={{
                        hidden: { y: "108%", opacity: 0 },
                        visible: { y: "0%", opacity: 1 },
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.04 + idx * 0.035,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
                <span className="hero-year ml-[0.22em] inline-flex overflow-clip pb-[0.16em] pt-[0.08em] pr-[0.14em]">
                  <motion.span
                    className="inline-block italic text-cel-yellow will-change-transform"
                    variants={{
                      hidden: { y: "120%", opacity: 0 },
                      visible: { y: "0%", opacity: 1 },
                    }}
                    transition={{
                      duration: 0.85,
                      delay: 0.36,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    &rsquo;27
                  </motion.span>
                </span>
              </span>
            </motion.h1>

            {/* Wide-Tracked Canary Subhead (Silent Metamorphosis Poster Echo) */}
            <motion.div
              className="mt-3 flex items-center justify-center gap-3 md:mt-4 md:justify-start md:gap-4"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
            >
              <span
                aria-hidden="true"
                className="h-px w-6 bg-cel-yellow/70 md:w-10"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cel-yellow sm:text-xs sm:tracking-[0.42em]">
                Silent Metamorphosis
              </p>
              <span
                aria-hidden="true"
                className="h-px w-6 bg-cel-yellow/70 md:hidden"
              />
            </motion.div>
          </div>

          {/* Desktop Celestial Astrolabe Instrument — dedicated right-hand column, zero collision with masthead */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none hidden shrink-0 md:block will-change-transform"
            style={
              prefersReduced
                ? undefined
                : { x: astrolabeMouseX, y: astrolabeY }
            }
          >
            <motion.div
              className="relative flex h-48 w-48 items-center justify-center lg:h-64 lg:w-64 xl:h-[21rem] xl:w-[21rem]"
              style={prefersReduced ? undefined : { y: astrolabeMouseY }}
            >
              {/* Soft atmospheric solar corona glow (no flat yellow circle) */}
              <div className="float-c absolute inset-6 rounded-full bg-cel-yellow/[0.14] blur-3xl" />

              {/* Outer calibrated orbital ring with cardinal ticks & zenith star */}
              <motion.div
                className="absolute inset-0 rounded-full border border-cel-cream/20"
                style={prefersReduced ? undefined : { rotate: ringRotate }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cel-yellow" />
                <span className="absolute -bottom-1.5 left-1/2 h-3 w-px -translate-x-1/2 bg-cel-cream/45" />
                <span className="absolute -left-1.5 top-1/2 h-px w-3 -translate-y-1/2 bg-cel-cream/45" />
                <span className="absolute -right-1.5 top-1/2 h-px w-3 -translate-y-1/2 bg-cel-cream/45" />
              </motion.div>

              {/* Inner counter-rotating meridian ring */}
              <motion.div
                className="absolute inset-6 rounded-full border border-cel-cream/12 lg:inset-8"
                style={prefersReduced ? undefined : { rotate: innerRingRotate }}
              >
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cel-cream/65" />
              </motion.div>

              {/* Scroll-wound Kinetic CELESTRA Astrolabe Mark */}
              <CelestraMark
                mode="scroll"
                scrollProgress={scrollYProgress}
                scrollRange={[-20, 68]}
                decorative
                className="h-28 w-28 text-cel-cream/[0.24] lg:h-40 lg:w-40 xl:h-52 xl:w-52"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Grounded Bottom Editorial Bar: Manifesto, CTAs & Architectural Countdown */}
        <div className="grid gap-6 border-t border-cel-cream/20 pt-5 md:gap-8 md:pt-7 lg:grid-cols-12 lg:items-end">
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
          >
            <p className="max-w-lg text-sm leading-relaxed text-cel-cream/92 sm:text-base md:text-lg">
              Where{" "}
              <em className="font-display italic text-cel-yellow">
                imagination
              </em>{" "}
              meets engineering precision. South India&apos;s premier technical
              symposium, powered by IEI TKMCE.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:items-center md:mt-6">
              <Link
                href="/events"
                className="cta-pill justify-center !px-4 !text-[11px] sm:!px-6 sm:!text-xs"
              >
                Register
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/competitions"
                className="cta-ghost justify-center !px-4 !text-[11px] text-cel-cream sm:!px-6 sm:!text-xs"
              >
                Competitions
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-6 lg:flex lg:justify-end"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.34, ease: EDITORIAL_EASE }}
          >
            <CountdownStamp className="w-full max-w-md lg:w-auto lg:min-w-[380px]" />
          </motion.div>
        </div>
      </div>

      {/* Painterly Cloud Horizon sealing smoothly into MetricsBand (bg-cel-cream) */}
      <CloudHorizon />
    </section>
  );
}
