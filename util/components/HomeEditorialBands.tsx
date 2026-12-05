"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const INDEX_ITEMS = [
  {
    n: "01",
    tag: "Workshops & Talks",
    title: "Technical Extravaganza",
    body: "Three days of cutting-edge workshops, competitions, and tech talks that push the boundaries of innovation.",
    href: "/events",
  },
  {
    n: "02",
    tag: "Mentorship",
    title: "Industry Leaders",
    body: "Connect with pioneers and thought leaders from top tech companies sharing their insights and experiences.",
    href: "/events",
  },
  {
    n: "03",
    tag: "Arenas",
    title: "Epic Competitions",
    body: "Showcase your skills in hackathons, coding challenges, and project exhibitions with amazing prizes.",
    href: "/competitions",
  },
];

export function EditorialIndexSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-cel-off py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        >
          <p className="label-kicker text-cel-deep">Index</p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
            Three days of invention, competition, and atmosphere.
          </h2>
        </motion.div>

        <div className="mt-16 grid border-y border-cel-charcoal/15 md:grid-cols-3 md:divide-x md:divide-cel-charcoal/15">
          {INDEX_ITEMS.map((item, index) => (
            <motion.div
              key={item.n}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: index * 0.11,
                ease: EDITORIAL_EASE,
              }}
              className="group relative border-t border-cel-charcoal/15 bg-cel-off p-8 transition-colors duration-500 first:border-t-0 hover:bg-cel-cream/45 md:border-t-0 md:p-10"
            >
              {/* Crisp signal-canary top accent hairline on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-cel-yellow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="flex items-baseline justify-between gap-4">
                <p
                  className="font-display text-5xl text-cel-deep/35 transition-colors duration-400 group-hover:text-cel-deep"
                  aria-hidden="true"
                >
                  {item.n}
                </p>
                <span className="label-kicker !text-[10px] text-cel-charcoal/55">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl leading-tight md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-cel-charcoal/80">
                {item.body}
              </p>

              <Link
                href={item.href}
                className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-cel-deep transition-transform duration-300 group-hover:translate-x-1"
              >
                Explore
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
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
  const orbitY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      ref={sectionRef}
      className="grain relative overflow-hidden bg-cel-charcoal text-cel-cream"
    >
      {/* Subtle scroll-linked surrealist orbital accent echoing the Hero sky */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 hidden h-96 w-96 rounded-full border border-cel-cream/12 md:block"
        style={
          prefersReduced ? undefined : { rotate: orbitRotate, y: orbitY }
        }
      >
        <span className="absolute left-1/2 -top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-cel-yellow/80" />
        <span className="absolute inset-10 rounded-full border border-cel-cream/8" />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-12 px-6 py-24 md:grid-cols-12 md:py-32">
        <motion.div
          className="md:col-span-7"
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        >
          <p className="label-kicker text-cel-yellow">The Symposium</p>
          <h2 className="font-display mt-5 text-4xl leading-[1.05] md:text-6xl">
            About Celestra
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-cel-cream/85 md:text-lg">
            Celestra is more than just a technical festival — it&apos;s a celebration of
            innovation, creativity, and technological excellence. Born from the
            collaborative spirit of IEI TKMCE, we bring together the brightest minds in
            technology and engineering for an unforgettable experience of learning,
            competition, and growth.
          </p>
        </motion.div>

        <motion.div
          className="md:col-span-5"
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
        >
          <div className="border border-cel-cream/20 bg-cel-charcoal/80 p-8">
            <p className="label-kicker text-cel-yellow">Where</p>
            <p className="font-display mt-4 text-3xl">TKM College of Engineering</p>
            <p className="mt-2 text-base text-cel-cream/80">Kollam, Kerala</p>
            <div className="hairline my-8 bg-cel-cream" />
            <p className="text-base leading-relaxed text-cel-cream/85">
              Enter through workshops and competitions — registration lives on each event
              page.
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
