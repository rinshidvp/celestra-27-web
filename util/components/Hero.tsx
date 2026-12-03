"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Cloud from "./Cloud";

export default function Hero() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 24;
      const y = (event.clientY / window.innerHeight - 0.5) * 16;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="sky-field grain relative min-h-[100svh] overflow-hidden text-cel-cream">
      <div
        ref={layerRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <span className="editorial-num absolute -left-6 top-24 text-white md:left-8 md:top-28">
          27
        </span>
        <div className="absolute right-[-8%] top-[12%] h-56 w-56 rounded-full bg-cel-yellow/85 blur-[2px] float-c md:right-[10%] md:h-72 md:w-72" />
        <div className="absolute right-[12%] top-[18%] h-64 w-64 rounded-full border border-cel-cream/30 md:right-[18%] md:h-80 md:w-80" />
        <Cloud className="cloud-slow absolute -left-10 top-28 w-64 opacity-70 md:w-80" />
        <Cloud className="cloud-slow absolute -right-16 top-[42%] w-72 opacity-50 md:w-96" />
        <Cloud className="absolute bottom-[18%] left-[8%] w-52 opacity-60 md:w-72" />
        <div className="absolute left-[18%] top-[48%] h-24 w-24 rotate-12 border border-cel-cream/25 hidden md:block" />
        <div className="absolute bottom-[12%] right-[28%] h-3 w-3 rounded-full bg-cel-yellow" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 md:justify-between md:pb-20 md:pt-36">
        <div className="flex items-start justify-between gap-6">
          <p className="label-kicker max-w-[14rem] text-cel-cream/80">
            Vol. 27 · IEI TKMCE
            <span className="mt-2 block tracking-[0.28em]">A technical symposium</span>
          </p>
          <p className="hidden max-w-[11rem] text-right text-[11px] leading-relaxed tracking-[0.18em] uppercase text-cel-cream/70 md:block">
            Conceptual surrealism
            <br />
            × editorial form
          </p>
        </div>

        <div className="mt-16 md:mt-0">
          <h1 className="font-display hero-title text-cel-cream">
            CELESTRA
            <span className="hero-year ml-3 inline-block align-top text-cel-yellow md:ml-6">
              &rsquo;27
            </span>
          </h1>
          <div className="mt-10 flex max-w-3xl flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-cel-cream/85 md:text-lg">
              Where innovation meets excellence. South India&apos;s premier technical
              symposium, powered by IEI TKMCE.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/events" className="cta-pill">
                Register
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/competitions" className="cta-ghost text-cel-cream">
                Competitions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
