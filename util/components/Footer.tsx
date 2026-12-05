import Link from "next/link";
import CelestraMark from "./CelestraMark";

export default function Footer() {
  return (
    <footer className="border-t border-cel-cream/10 bg-cel-charcoal text-cel-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-kicker text-cel-yellow">IEI TKMCE · Vol. 27</p>
            <div className="group mt-4 inline-flex items-center gap-4">
              <CelestraMark
                mode="hover"
                decorative
                className="h-14 w-14 shrink-0 text-cel-yellow md:h-[4.5rem] md:w-[4.5rem]"
              />
              <p className="font-display text-5xl leading-none md:text-7xl">
                CELESTRA{" "}
                <span className="italic text-cel-yellow">&rsquo;27</span>
              </p>
            </div>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-cel-cream/80">
              A technical symposium of imagination and engineering — TKM College of
              Engineering, Kollam.
            </p>
          </div>
          <div className="flex flex-col gap-1 text-sm tracking-[0.2em] uppercase">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center py-2 hover:text-cel-yellow focus-visible:outline-cel-yellow transition-colors"
            >
              Home
            </Link>
            <Link
              href="/events"
              className="inline-flex min-h-11 items-center py-2 hover:text-cel-yellow focus-visible:outline-cel-yellow transition-colors"
            >
              Events
            </Link>
            <Link
              href="/competitions"
              className="inline-flex min-h-11 items-center py-2 hover:text-cel-yellow focus-visible:outline-cel-yellow transition-colors"
            >
              Competitions
            </Link>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-cel-cream/15 pt-6 text-xs tracking-[0.18em] uppercase text-cel-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© CELESTRA &rsquo;27 · TKM College of Engineering</span>
          <span className="font-mono text-[11px] text-cel-cream/55">
            8.9142° N, 76.6319° E · IEI TKMCE
          </span>
        </div>
      </div>
    </footer>
  );
}
