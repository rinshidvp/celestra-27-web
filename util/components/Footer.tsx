import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-cel-charcoal text-cel-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-kicker text-cel-yellow">IEI TKMCE</p>
            <p className="font-display mt-4 text-5xl leading-none md:text-7xl">
              CELESTRA <span className="text-cel-yellow">&rsquo;27</span>
            </p>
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
        <div className="mt-16 flex flex-col gap-3 border-t border-cel-cream/15 pt-6 text-xs tracking-[0.18em] uppercase text-cel-cream/70 sm:flex-row sm:justify-between">
          <span>© CELESTRA &rsquo;27 · TKM College of Engineering</span>
          <span>IEI TKMCE</span>
        </div>
      </div>
    </footer>
  );
}
