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

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {competitions.map((competition, index) => (
            <Reveal key={competition.id} delay={(index % 3) * 80} className="card-editorial">
              <Link href={`/competitions/${competition.id}`} className="group block">
                <div className="mr-[18px] mb-[18px]">
                  <div className="card-media relative overflow-hidden bg-cel-cream img-offset">
                    <img
                      src={competition.image}
                      alt={competition.title}
                      width={600}
                      height={400}
                      className="h-72 w-full object-cover"
                    />
                  </div>
                </div>
                <p className="label-kicker mt-4 text-cel-deep">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="font-display mt-2 text-3xl leading-tight">{competition.title}</h2>
                <p className="mt-3 line-clamp-2 text-base leading-relaxed text-cel-charcoal/80">
                  {competition.description}
                </p>
                <span className="mt-6 inline-block text-xs font-semibold tracking-[0.2em] uppercase text-cel-deep group-hover:text-cel-charcoal transition-colors">
                  View details →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Competitions;
