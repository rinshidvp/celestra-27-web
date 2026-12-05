"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import events from "@/util/Data/Event";
import competitions from "@/util/Data/competitions";
import CelestraMark from "./CelestraMark";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type IndexPillar = {
  n: string;
  tag: string;
  countBadge: string;
  title: string;
  body: string;
  href: string;
  previewImage: string;
  previewTitle: string;
};

export function EditorialIndexSection() {
  const prefersReduced = useReducedMotion();

  const indexItems = useMemo<IndexPillar[]>(() => {
    const workshopCount = Math.max(1, events.length - 1);
    const totalEventsCount = events.length;
    const compCount = competitions.length;

    return [
      {
        n: "01",
        tag: "Workshops & Labs",
        countBadge: `${String(workshopCount).padStart(2, "0")} Sessions`,
        title: "Technical Extravaganza",
        body: "Hands-on engineering labs spanning EV Dynamics, STM32 microcontrollers, Cloud & DevOps, Primavera, and LaTeX.",
        href: "/events",
        previewImage: events[0]?.image ?? "/events/EV-Dynamics/EV-Dynamics.jpeg",
        previewTitle: events[0]?.title ?? "EV Dynamics",
      },
      {
        n: "02",
        tag: "Mentorship & Culture",
        countBadge: `${String(totalEventsCount).padStart(2, "0")} Dossiers`,
        title: "Industry Leaders",
        body: "Learn directly from practicing engineers and alumni pioneers—capped by Casablanca, CELESTRA's signature cultural night.",
        href: "/events",
        previewImage: events[4]?.image ?? "/events/Cloud-X-DevOps/Cloud-X-DevOps.jpeg",
        previewTitle: events[4]?.title ?? "Cloud X DevOps",
      },
      {
        n: "03",
        tag: "Arenas",
        countBadge: `${String(compCount).padStart(2, "0")} Arenas`,
        title: "Epic Competitions",
        body: "Test strategy, engineering analysis, and squad synergy across Civicon, Perfect Murder II, Arcade Vault, and esports showdowns.",
        href: "/competitions",
        previewImage: competitions[0]?.image ?? "/events/Civicon/civicon.jpeg",
        previewTitle: competitions[0]?.title ?? "Civicon",
      },
    ];
  }, []);

  return (
    <section className="relative bg-cel-off py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          >
            <p className="label-kicker text-cel-deep">Catalogue · Index</p>
            <h2 className="font-display mt-3 max-w-3xl text-[2rem] leading-[1.06] sm:text-4xl md:mt-4 md:text-6xl">
              Three days of{" "}
              <em className="italic font-normal text-cel-deep">invention</em>,
              competition, and{" "}
              <em className="italic font-normal text-cel-deep">atmosphere</em>.
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
            className="max-w-xs text-sm leading-relaxed text-cel-charcoal/70"
          >
            Explore{" "}
            <strong className="font-semibold text-cel-charcoal">
              {events.length + competitions.length} curated dossiers
            </strong>{" "}
            spanning technical workshops, arenas, and cultural showcases.
          </motion.p>
        </div>

        <div className="mt-10 grid border-y border-cel-charcoal/15 md:mt-14 md:grid-cols-3 md:divide-x md:divide-cel-charcoal/15">
          {indexItems.map((item, index) => (
            <motion.article
              key={item.n}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: index * 0.11,
                ease: EDITORIAL_EASE,
              }}
              className="group relative flex flex-col justify-between border-t border-cel-charcoal/15 bg-cel-off p-5 transition-colors duration-500 first:border-t-0 hover:bg-cel-cream/45 sm:p-6 md:border-t-0 md:p-8"
            >
              {/* Crisp signal-canary top accent hairline on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-cel-yellow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p
                    className="font-display text-4xl text-cel-deep/35 transition-colors duration-400 group-hover:text-cel-deep md:text-5xl"
                    aria-hidden="true"
                  >
                    {item.n}
                  </p>
                  <div className="text-right">
                    <span className="label-kicker block !text-[10px] text-cel-charcoal/55">
                      {item.tag}
                    </span>
                    <span className="mt-1 inline-block border border-cel-charcoal/15 bg-cel-cream/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cel-deep">
                      {item.countBadge}
                    </span>
                  </div>
                </div>

                {/* Archival Museum-Matted Full 4:5 Poster Plate (Zero Crop, Caption Below) */}
                <Link
                  href={item.href}
                  className="mt-5 mb-5 block border border-cel-charcoal/12 bg-cel-cream/55 p-3 transition-colors duration-500 group-hover:border-cel-charcoal/25 group-hover:bg-cel-cream/85 sm:p-4 md:my-6"
                >
                  <div className="mx-auto w-[176px] pr-1.5 pb-1.5 sm:w-[200px] md:w-full md:max-w-[224px] md:pr-2 md:pb-2">
                    <div className="relative aspect-[4/5] w-full overflow-hidden border border-cel-charcoal/15 bg-cel-off shadow-[6px_6px_0_0_var(--cel-yellow)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:shadow-[0px_0px_0_0_var(--cel-yellow)] md:group-hover:-translate-x-0.5 md:group-hover:-translate-y-0.5 md:group-hover:shadow-[8px_8px_0_0_var(--cel-yellow)]">
                      <Image
                        src={item.previewImage}
                        alt={`${item.previewTitle} — featured in ${item.title}`}
                        fill
                        sizes="(max-width: 640px) 180px, (max-width: 768px) 200px, 230px"
                        className="object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-cel-charcoal/12 pt-2 text-[10px] uppercase tracking-[0.2em]">
                    <span className="font-semibold text-cel-charcoal/55">
                      Featured
                    </span>
                    <span className="truncate font-semibold text-cel-deep">
                      {item.previewTitle}
                    </span>
                  </div>
                </Link>

                <h3 className="font-display text-2xl leading-tight text-cel-charcoal transition-colors duration-300 group-hover:text-cel-deep md:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cel-charcoal/80 md:mt-3 md:text-[15px]">
                  {item.body}
                </p>
              </div>

              <Link
                href={item.href}
                className="mt-6 inline-flex min-h-10 items-center gap-2 border-t border-cel-charcoal/12 pt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-cel-deep transition-transform duration-300 group-hover:translate-x-1 md:mt-7"
              >
                Explore track
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlueprintCrosshair({ position }: { position: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${position} flex h-3.5 w-3.5 items-center justify-center text-cel-yellow/75`}
    >
      <span className="absolute h-full w-px bg-current" />
      <span className="absolute h-px w-full bg-current" />
    </span>
  );
}

export function AboutEditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const orbitRotate = useTransform(scrollYProgress, [0, 1], [-18, 42]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section
      ref={sectionRef}
      className="grain relative overflow-hidden bg-cel-charcoal text-cel-cream"
    >
      {/* Scroll-wound monumental Kinetic Astrolabe & orbital geometry */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 hidden h-[28rem] w-[28rem] items-center justify-center md:flex"
        style={prefersReduced ? undefined : { y: orbitY }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border border-cel-cream/10"
          style={prefersReduced ? undefined : { rotate: orbitRotate }}
        >
          <span className="absolute left-1/2 -top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-cel-yellow/80" />
          <span className="absolute inset-12 rounded-full border border-cel-cream/8" />
        </motion.div>
        <CelestraMark
          mode="scroll"
          scrollProgress={scrollYProgress}
          scrollRange={[-30, 85]}
          decorative
          className="h-72 w-72 text-cel-yellow/[0.11]"
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-10 px-5 py-16 sm:px-6 md:grid-cols-12 md:gap-12 md:py-28">
        <motion.div
          className="md:col-span-7"
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        >
          <p className="label-kicker text-cel-yellow">The Symposium</p>
          <h2 className="font-display mt-5 text-4xl leading-[1.04] md:text-6xl">
            About{" "}
            <em className="italic font-normal text-cel-yellow">Celestra</em>
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-cel-cream/85 md:text-lg">
            Celestra is more than just a technical festival — it&apos;s a celebration of
            innovation, creativity, and technological excellence. Born from the
            collaborative spirit of IEI TKMCE, we bring together the brightest minds in
            technology and engineering for an unforgettable experience of learning,
            competition, and growth.
          </p>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-cel-cream/15 pt-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cel-cream/55">
                Presented By
              </p>
              <p className="font-display mt-1 text-xl text-cel-cream">
                IEI Students&apos; Chapter
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cel-cream/55">
                Theme
              </p>
              <p className="font-display mt-1 text-xl italic text-cel-yellow">
                Silent Metamorphosis
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="md:col-span-5"
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
        >
          {/* Blueprint Venue Dossier Card with drafting crosshairs & hover-twist colophon seal */}
          <div className="group relative border border-cel-cream/20 bg-cel-charcoal/85 p-6 md:p-8">
            <BlueprintCrosshair position="-left-[7px] -top-[7px]" />
            <BlueprintCrosshair position="-right-[7px] -top-[7px]" />
            <BlueprintCrosshair position="-left-[7px] -bottom-[7px]" />
            <BlueprintCrosshair position="-right-[7px] -bottom-[7px]" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label-kicker text-cel-yellow">Venue Dossier</p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-cel-cream/65">
                  8.9142° N, 76.6319° E
                </p>
              </div>
              <CelestraMark
                mode="hover"
                decorative
                className="h-11 w-11 shrink-0 text-cel-yellow"
              />
            </div>

            <p className="font-display mt-6 text-3xl leading-tight">
              TKM College of Engineering
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.22em] text-cel-cream/75">
              Karicode · Kollam, Kerala
            </p>

            <div className="hairline my-7 bg-cel-cream" />

            <p className="text-base leading-relaxed text-cel-cream/85">
              Enter through workshops and competitions — registration lives on each event
              dossier page.
            </p>

            <Link href="/events" className="cta-pill mt-8">
              Browse events
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
