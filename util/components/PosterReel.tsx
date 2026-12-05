"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import events from "@/util/Data/Event";
import competitions from "@/util/Data/competitions";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type DossierCard = {
  indexLabel: string;
  category: "Workshop" | "Competition" | "Cultural";
  title: string;
  venue: string;
  image: string;
  href: string;
};

function buildFeaturedDossiers(): DossierCard[] {
  const picks: Array<{
    source: "event" | "competition";
    id: number;
    category: DossierCard["category"];
  }> = [
    { source: "event", id: 0, category: "Workshop" },
    { source: "event", id: 2, category: "Workshop" },
    { source: "competition", id: 0, category: "Competition" },
    { source: "event", id: 4, category: "Workshop" },
    { source: "competition", id: 2, category: "Competition" },
    { source: "event", id: 1, category: "Workshop" },
    { source: "competition", id: 1, category: "Competition" },
    { source: "event", id: 5, category: "Cultural" },
  ];

  const items: DossierCard[] = [];

  for (const pick of picks) {
    const entry =
      pick.source === "event" ? events[pick.id] : competitions[pick.id];
    if (!entry) continue;
    items.push({
      indexLabel: String(items.length + 1).padStart(2, "0"),
      category: pick.category,
      title: entry.title,
      venue: entry.venue,
      image: entry.image,
      href:
        pick.source === "event"
          ? `/events/${entry.id}`
          : `/competitions/${entry.id}`,
    });
  }

  return items;
}

function PosterCard({ item }: { item: DossierCard }) {
  return (
    <Link
      href={item.href}
      className="card-editorial group flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col md:w-[310px] md:max-w-none lg:w-[340px]"
    >
      <div className="mb-4 flex items-center justify-between border-b border-cel-charcoal/15 pb-3">
        <span className="font-display text-xl text-cel-deep">
          {item.indexLabel}
        </span>
        <span className="label-kicker !text-[10px] text-cel-charcoal/70">
          {item.category}
        </span>
      </div>

      <div className="card-media img-cut relative aspect-[4/5] w-full overflow-hidden bg-cel-charcoal/10">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 76vw, 340px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cel-charcoal/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-display text-2xl leading-snug text-cel-charcoal transition-colors duration-300 group-hover:text-cel-deep">
            {item.title}
          </h3>
          <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-cel-charcoal/65">
            {item.venue}
          </p>
        </div>

        <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-cel-deep transition-transform duration-300 group-hover:translate-x-1">
          Open dossier
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export default function PosterReel() {
  const dossiers = useMemo(() => buildFeaturedDossiers(), []);
  const prefersReduced = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(distance);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [prefersReduced, dossiers.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section className="relative bg-cel-cream text-cel-charcoal">
      {/* Mobile & Reduced-Motion Layout: crisp native horizontal swipe */}
      <div
        className={`${
          prefersReduced ? "block" : "block md:hidden"
        } py-20`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <p className="label-kicker text-cel-deep">Catalogue · Selected Dossiers</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display max-w-2xl text-4xl leading-[1.02] md:text-6xl">
              Workshops, arenas &amp; showcases.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/events" className="cta-pill">
                All events
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/competitions"
                className="cta-ghost text-cel-charcoal hover:!bg-cel-charcoal hover:!text-cel-cream hover:!border-cel-charcoal"
              >
                Competitions
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4">
          {dossiers.map((item) => (
            <PosterCard key={item.href} item={item} />
          ))}
        </div>
      </div>

      {/* Desktop Scroll-Driven Horizontal Motion Strip */}
      {!prefersReduced && (
        <div
          ref={sectionRef}
          className="relative hidden md:block h-[260vh]"
        >
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-8">
            <div className="mx-auto w-full max-w-7xl px-6">
              <motion.div
                className="flex items-end justify-between gap-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              >
                <div>
                  <p className="label-kicker text-cel-deep">
                    Catalogue · Selected Dossiers
                  </p>
                  <h2 className="font-display mt-3 text-4xl leading-[1.02] lg:text-5xl">
                    Workshops, arenas &amp; showcases.
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <Link href="/events" className="cta-pill">
                    All events
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/competitions"
                    className="cta-ghost text-cel-charcoal hover:!bg-cel-charcoal hover:!text-cel-cream hover:!border-cel-charcoal"
                  >
                    Competitions
                  </Link>
                </div>
              </motion.div>

              {/* Viewport container aligned to max-w-7xl */}
              <div
                ref={viewportRef}
                className="mt-10 overflow-visible"
              >
                <motion.div
                  ref={trackRef}
                  className="flex w-max gap-8 pr-6 will-change-transform"
                  style={{ x }}
                >
                  {dossiers.map((item) => (
                    <PosterCard key={item.href} item={item} />
                  ))}
                </motion.div>
              </div>

              {/* Scroll-synced editorial progress rail */}
              <div className="mt-10 flex items-center gap-6">
                <span className="label-kicker !text-[10px] text-cel-charcoal/65">
                  Scroll to browse
                </span>
                <div className="relative h-px flex-1 bg-cel-charcoal/15">
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-full origin-left bg-cel-deep"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
                <span className="font-display text-sm text-cel-deep">
                  01 — {String(dossiers.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
