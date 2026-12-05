"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import events from "@/util/Data/Event";
import competitions from "@/util/Data/competitions";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type CategoryFilter = "All" | "Workshop" | "Competition" | "Cultural";

type DossierCard = {
  indexLabel: string;
  category: Exclude<CategoryFilter, "All">;
  title: string;
  venue: string;
  image: string;
  href: string;
};

const FILTER_OPTIONS: Array<{ key: CategoryFilter; label: string }> = [
  { key: "All", label: "All" },
  { key: "Workshop", label: "Workshops" },
  { key: "Competition", label: "Competitions" },
  { key: "Cultural", label: "Cultural" },
];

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

function PosterCard({
  item,
  index,
  scrollProgress,
  stagger = false,
}: {
  item: DossierCard;
  index: number;
  scrollProgress?: MotionValue<number>;
  stagger?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const idleProgress = useMotionValue(0.5);
  const imageParallaxX = useTransform(
    scrollProgress ?? idleProgress,
    [0, 1],
    ["-5%", "5%"]
  );
  const enableParallax = Boolean(scrollProgress) && !prefersReduced;

  return (
    <Link
      href={item.href}
      className={`card-editorial group flex w-[76vw] max-w-[290px] shrink-0 snap-start flex-col md:w-[255px] md:max-w-none lg:w-[280px] xl:w-[305px] ${
        stagger && index % 2 === 1 ? "md:mt-6" : "md:mt-0"
      }`}
    >
      <div className="relative mb-4 flex items-center justify-between border-b border-cel-charcoal/15 pb-3">
        <span className="font-display text-xl text-cel-deep transition-colors duration-300 group-hover:text-cel-charcoal">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="label-kicker !text-[10px] text-cel-charcoal/70">
          {item.category}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-cel-yellow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      </div>

      <div className="card-media img-cut relative aspect-[4/5] w-full overflow-hidden bg-cel-charcoal/10">
        {enableParallax ? (
          <motion.div
            className="absolute inset-0 scale-[1.12] will-change-transform"
            style={{ x: imageParallaxX }}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 76vw, 340px"
              className="object-cover"
            />
          </motion.div>
        ) : (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 76vw, 340px"
            className="object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cel-charcoal/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
  const allDossiers = useMemo(() => buildFeaturedDossiers(), []);
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [activeIndex, setActiveIndex] = useState(1);
  const [mobileIndex, setMobileIndex] = useState(1);

  const dossiers = useMemo(() => {
    if (activeFilter === "All") return allDossiers;
    return allDossiers.filter((d) => d.category === activeFilter);
  }, [allDossiers, activeFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: allDossiers.length,
      Workshop: 0,
      Competition: 0,
      Cultural: 0,
    };
    for (const item of allDossiers) {
      counts[item.category] += 1;
    }
    return counts;
  }, [allDossiers]);

  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileScrollerRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    setMaxTranslate(distance);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [prefersReduced, dossiers.length, measure]);

  const handleFilterChange = (next: CategoryFilter) => {
    setActiveFilter(next);
    setActiveIndex(1);
    setMobileIndex(1);
    if (mobileScrollerRef.current) {
      mobileScrollerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleMobileScroll = () => {
    const el = mobileScrollerRef.current;
    if (!el || dossiers.length <= 1) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    const idx = Math.min(
      dossiers.length,
      Math.max(1, Math.round(ratio * (dossiers.length - 1)) + 1)
    );
    setMobileIndex((prev) => (prev === idx ? prev : idx));
  };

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

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReduced || dossiers.length <= 1) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(
      dossiers.length,
      Math.max(1, Math.round(clamped * (dossiers.length - 1)) + 1)
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const useStickyScroll = !prefersReduced && dossiers.length > 3;
  const runwayHeightClass =
    dossiers.length >= 6 ? "h-[260vh]" : "h-[165vh]";

  const filterBar = (
    <div
      role="tablist"
      aria-label="Filter featured dossiers by category"
      className="mt-6 flex flex-wrap gap-2"
    >
      {FILTER_OPTIONS.map((opt) => {
        const selected = activeFilter === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => handleFilterChange(opt.key)}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${
              selected
                ? "border-cel-charcoal bg-cel-charcoal text-cel-yellow"
                : "border-cel-charcoal/20 bg-transparent text-cel-charcoal/80 hover:border-cel-deep hover:text-cel-deep"
            }`}
          >
            <span>{opt.label}</span>
            <span
              className={`font-display text-xs ${
                selected ? "text-cel-cream/80" : "text-cel-charcoal/45"
              }`}
            >
              {String(filterCounts[opt.key]).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="relative border-t border-cel-charcoal/10 bg-cel-cream text-cel-charcoal">
      {/* Mobile, Reduced-Motion, or Short-Filter Layout: crisp native horizontal swipe */}
      <div
        className={`${
          useStickyScroll ? "block md:hidden" : "block"
        } py-20 md:py-24`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <p className="label-kicker text-cel-deep">Catalogue · Selected Dossiers</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display max-w-2xl text-4xl leading-[1.02] md:text-6xl">
              Workshops, arenas &amp;{" "}
              <em className="italic font-normal text-cel-deep">showcases</em>.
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

          {filterBar}
        </div>

        <div
          ref={mobileScrollerRef}
          onScroll={handleMobileScroll}
          className="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4"
        >
          {dossiers.map((item, idx) => (
            <PosterCard key={item.href} item={item} index={idx} />
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between px-6">
          <span className="label-kicker !text-[10px] text-cel-charcoal/60">
            Swipe to browse
          </span>
          <span className="font-display text-sm tabular-nums text-cel-deep">
            {String(Math.min(mobileIndex, dossiers.length)).padStart(2, "0")}{" "}
            <span className="text-cel-charcoal/40">/</span>{" "}
            {String(dossiers.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Desktop Scroll-Driven Living Exhibition Strip */}
      {useStickyScroll && (
        <div
          ref={sectionRef}
          className={`relative hidden md:block ${runwayHeightClass}`}
        >
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-6">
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
                  <h2 className="font-display mt-2 text-3xl leading-[1.02] lg:text-5xl">
                    Workshops, arenas &amp;{" "}
                    <em className="italic font-normal text-cel-deep">
                      showcases
                    </em>
                    .
                  </h2>
                  {filterBar}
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
              <div ref={viewportRef} className="mt-6 overflow-visible">
                <motion.div
                  ref={trackRef}
                  className="flex w-max items-start gap-7 pr-6 will-change-transform"
                  style={{ x }}
                >
                  {dossiers.map((item, idx) => (
                    <PosterCard
                      key={item.href}
                      item={item}
                      index={idx}
                      scrollProgress={smoothProgress}
                      stagger
                    />
                  ))}
                </motion.div>
              </div>

              {/* Scroll-synced editorial progress rail with live active dossier counter */}
              <div className="mt-6 flex items-center gap-6">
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
                <span className="font-display text-sm tabular-nums text-cel-deep">
                  {String(Math.min(activeIndex, dossiers.length)).padStart(2, "0")}{" "}
                  <span className="text-cel-charcoal/40">/</span>{" "}
                  {String(dossiers.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
