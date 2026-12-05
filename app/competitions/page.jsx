import React from "react";
import competitions from "@/util/Data/competitions";
import Link from "next/link";
import Reveal from "@/util/components/Reveal";

function Competitions() {
  return (
    <div className="relative overflow-hidden bg-cel-off text-cel-charcoal">
      <div className="sky-field grain relative overflow-hidden px-6 pb-16 pt-32 text-cel-cream md:pt-40">
        <div className="relative mx-auto max-w-7xl">
          <p className="label-kicker text-cel-yellow">Catalogue · 02</p>
          <h1 className="font-display mt-4 text-5xl leading-none sm:text-6xl md:text-8xl">
            Competitions
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cel-cream/90">
            Contests from the CELESTRA programme. Register from each competition page when
            entries are open.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-20">
        <div className="grid gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-3">
          {competitions.map((competition, index) => (
            <Reveal key={competition.id} delay={(index % 3) * 80} className="card-editorial">
              <Link
                href={`/competitions/${competition.id}`}
                className="group flex h-full flex-col border border-cel-charcoal/12 bg-cel-off p-5 transition-colors duration-300 hover:border-cel-charcoal/25 hover:bg-cel-cream/40 sm:p-6"
              >
                <div className="mb-4 flex items-baseline justify-between border-b border-cel-charcoal/12 pb-2.5">
                  <p className="font-display text-2xl leading-none text-cel-deep">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="label-kicker !text-[10px] text-cel-charcoal/60">
                    {competition.venue}
                  </span>
                </div>

                <div className="border border-cel-charcoal/12 bg-cel-cream/55 p-3 sm:p-3.5">
                  <div className="mx-auto w-[200px] pr-2 pb-2 sm:w-full">
                    <div className="relative aspect-[4/5] w-full overflow-hidden border border-cel-charcoal/15 bg-cel-off shadow-[8px_8px_0_0_var(--cel-yellow)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover:-translate-x-0.5 sm:group-hover:-translate-y-0.5 sm:group-hover:shadow-[10px_10px_0_0_var(--cel-yellow)]">
                      <img
                        src={competition.image}
                        alt={competition.title}
                        width={480}
                        height={600}
                        className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl leading-tight text-cel-charcoal transition-colors duration-300 group-hover:text-cel-deep sm:text-3xl">
                      {competition.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-cel-charcoal/80 sm:text-base">
                      {competition.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-block border-t border-cel-charcoal/12 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-cel-deep transition-colors group-hover:text-cel-charcoal">
                    Open dossier →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Competitions;
