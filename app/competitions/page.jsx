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
          <h1 className="font-display mt-4 text-6xl leading-none md:text-8xl">
            Competitions
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cel-cream/80">
            Contests from the CELESTRA programme. Register from each competition page when
            entries are open.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {competitions.map((competition, index) => (
            <Reveal key={index} delay={(index % 3) * 80} className="card-editorial">
              <Link href={`/competitions/${competition.id}`} className="group block">
                <div className="card-media relative overflow-hidden bg-cel-off img-offset">
                  <img
                    src={competition.image}
                    alt={competition.title}
                    className="h-72 w-full object-contain"
                  />
                </div>
                <p className="label-kicker mt-8 text-cel-blue">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-2 text-3xl leading-tight">{competition.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-cel-charcoal/65">
                  {competition.description}
                </p>
                <span className="mt-6 inline-block text-[11px] tracking-[0.28em] uppercase text-cel-blue group-hover:text-cel-deep">
                  Register now →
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
