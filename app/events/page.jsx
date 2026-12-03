import React from "react";
import events from "@/util/Data/Event";
import Link from "next/link";
import Reveal from "@/util/components/Reveal";

function Events() {
  return (
    <div className="relative overflow-hidden bg-cel-off text-cel-charcoal">
      <div className="sky-field grain relative overflow-hidden px-6 pb-16 pt-32 text-cel-cream md:pt-40">
        <div className="relative mx-auto max-w-7xl">
          <p className="label-kicker text-cel-yellow">Catalogue · 01</p>
          <h1 className="font-display mt-4 text-6xl leading-none md:text-8xl">Events</h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cel-cream/80">
            Workshops and experiences from the CELESTRA programme. Open a card to view
            details and register.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={index} delay={(index % 3) * 80} className="card-editorial">
              <Link href={`/events/${event.id}`} className="group block">
                <div className="card-media img-cut relative overflow-hidden bg-cel-cream">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-72 w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="label-kicker text-cel-blue">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display mt-2 text-3xl leading-tight">{event.title}</h3>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-cel-charcoal/65">
                  {event.description}
                </p>
                <div className="mt-5 space-y-1 text-xs tracking-[0.14em] uppercase text-cel-charcoal/55">
                  <p>{event.time}</p>
                  <p>{event.venue}</p>
                  <p>{event.capacity} capacity</p>
                </div>
                <span className="mt-6 inline-block text-[11px] tracking-[0.28em] uppercase text-cel-blue group-hover:text-cel-deep">
                  Open dossier →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Events;
