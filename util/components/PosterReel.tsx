"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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
  stagger = false,
}: {
  item: DossierCard;
  index: number;
  stagger?: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={`card-editorial group flex w-[56vw] max-w-[214px] shrink-0 snap-start flex-col sm:w-[228px] sm:max-w-none md:w-[232px] lg:w-[252px] xl:w-[268px] ${
        stagger && index % 2 === 1 ? "md:mt-5" : "md:mt-0"
      }`}
    >
      <div className="relative mb-2.5 flex items-baseline justify-between border-b border-cel-charcoal/15 pb-2 md:mb-3 md:pb-2.5">
        <span className="font-display text-lg leading-none text-cel-deep transition-colors duration-300 group-hover:text-cel-charcoal md:text-xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="label-kicker !text-[9px] text-cel-charcoal/65 sm:!text-[10px]">
          {item.category}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-cel-yellow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      </div>

      {/* Archival Sharp-Corner Full 4:5 Poster Frame (Zero Clip, Zero Crop) */}
      <div className="pr-1.5 pb-1.5 md:pr-2 md:pb-2">
        <div className="relative aspect-[4/5] w-full border border-cel-charcoal/15 bg-cel-off p-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-cel-charcoal/30 group-hover:shadow-[6px_6px_0_0_var(--cel-yellow)] md:p-2 md:group-hover:shadow-[8px_8px_0_0_var(--cel-yellow)]">
          <div className="relative h-full w-full overflow-hidden bg-cel-off">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 214px, (max-width: 1024px) 240px, 270px"
              className="object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col justify-between md:mt-3.5">
        <div>
          <h3 className="font-display line-clamp-1 text-lg leading-snug text-cel-charcoal transition-colors duration-300 group-hover:text-cel-deep md:text-xl">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-[10px] uppercase tracking-[0.18em] text-cel-charcoal/65 md:text-[11px]">
            {item.venue}
          </p>
        </div>

        <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cel-deep transition-transform duration-300 group-hover:translate-x-1 md:mt-3.5 md:text-[11px]">
          Open dossier
          <ArrowUpRight className="h-3 w-3 md:h-3.5 md:w-3.5" />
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
  const [mobileProgress, setMobileProgress] = useState(0);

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
    setMobileProgress(0);
    if (mobileScrollerRef.current) {
      mobileScrollerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleMobileScroll = () => {
    const el = mobileScrollerRef.current;
    if (!el || dossiers.length <= 1) {
      setMobileProgress(0);
      return;
    }
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setMobileProgress(ratio);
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
    dossiers.length >= 6 ? "h-[250vh]" : "h-[160vh]";

  const filterBar = (
    <div
      role="tablist"
      aria-label="Filter featured dossiers by category"
      className="no-scrollbar mt-5 flex items-center justify-between gap-2 overflow-x-auto border-b border-cel-charcoal/15 sm:justify-start sm:gap-7"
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
            className={`relative shrink-0 cursor-pointer inline-flex items-baseline gap-1 pb-2.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors sm:gap-1.5 sm:text-[11px] sm:tracking-[0.16em] ${
              selected
                ? "text-cel-charcoal"
                : "text-cel-charcoal/50 hover:text-cel-charcoal"
            }`}
          >
            <span>{opt.label}</span>
            <span
              className={`font-mono text-[9px] tabular-nums sm:text-[10px] ${
                selected ? "text-cel-deep" : "text-cel-charcoal/40"
              }`}
            >
              {String(filterCounts[opt.key]).padStart(2, "0")}
            </span>
            {selected && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] bg-cel-deep"
              />
            )}
          </button>
        );
      })}
    </div>
  );

  const mobileBarScale =
    dossiers.length <= 1 ? 1 : Math.max(0.12, mobileProgress);

  return (
    <section className="relative border-t border-cel-charcoal/10 bg-cel-cream text-cel-charcoal">
      {/* Mobile, Reduced-Motion, or Short-Filter Layout: compact native horizontal swipe */}
      <div
        className={`${
          useStickyScroll ? "block md:hidden" : "block"
        } py-12 md:py-20`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <p className="label-kicker text-cel-deep">Catalogue · Selected Dossiers</p>
          <div className="mt-3 flex flex-col gap-4 md:mt-4 md:flex-row md:items-end md:justify-between md:gap-6">
            <h2 className="font-display max-w-2xl text-[2rem] leading-[1.04] sm:text-4xl md:text-5xl">
              Workshops, arenas &amp;{" "}
              <em className="italic font-normal text-cel-deep">showcases</em>.
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/events"
                className="cta-pill !min-h-10 !px-4 !py-2 !text-[11px] sm:!min-h-11 sm:!px-5 sm:!py-2.5 sm:!text-xs"
              >
                All events
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/competitions"
                className="cta-ghost !min-h-10 !px-4 !py-2 !text-[11px] text-cel-charcoal hover:!border-cel-charcoal hover:!bg-cel-charcoal hover:!text-cel-cream sm:!min-h-11 sm:!px-5 sm:!py-2.5 sm:!text-xs"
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
          className="no-scrollbar mx-auto mt-6 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 sm:gap-5 sm:scroll-pl-6 sm:px-6"
        >
          {dossiers.map((item, idx) => (
            <PosterCard key={item.href} item={item} index={idx} />
          ))}
        </div>

        <div className="mx-auto mt-5 flex max-w-7xl items-center gap-4 px-5 sm:px-6">
          <span className="label-kicker shrink-0 !text-[10px] text-cel-charcoal/55">
            Swipe to browse
          </span>
          <div className="relative h-px flex-1 bg-cel-charcoal/15">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-full origin-left bg-cel-deep transition-transform duration-150"
              style={{ transform: `scaleX(${mobileBarScale})` }}
            />
          </div>
          <span className="font-display shrink-0 text-sm tabular-nums text-cel-deep">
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
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-5">
            <div className="mx-auto w-full max-w-7xl px-6">
              <motion.div
                className="flex items-end justify-between gap-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              >
                <div className="min-w-0 flex-1">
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
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <Link href="/events" className="cta-pill !py-2.5 !px-5">
                    All events
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/competitions"
                    className="cta-ghost !py-2.5 !px-5 text-cel-charcoal hover:!border-cel-charcoal hover:!bg-cel-charcoal hover:!text-cel-cream"
                  >
                    Competitions
                  </Link>
                </div>
              </motion.div>

              {filterBar}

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
                      stagger
                    />
                  ))}
                </motion.div>
              </div>

              {/* Scroll-synced editorial progress rail with live active dossier counter */}
              <div className="mt-5 flex items-center gap-6">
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
