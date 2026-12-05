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
          <h1 className="font-display mt-4 text-5xl leading-none sm:text-6xl md:text-8xl">
            Events
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cel-cream/90">
            Workshops and experiences from the CELESTRA programme. Open a card to view
            details and register.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={event.id} delay={(index % 3) * 80} className="card-editorial">
              <Link href={`/events/${event.id}`} className="group block">
                <div className="card-media img-cut relative overflow-hidden bg-cel-cream">
                  <img
                    src={event.image}
                    alt={event.title}
                    width={600}
                    height={400}
                    className="h-72 w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="label-kicker text-cel-deep">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="font-display mt-2 text-3xl leading-tight">{event.title}</h2>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-base leading-relaxed text-cel-charcoal/80">
                  {event.description}
                </p>
                <div className="mt-5 space-y-1 text-xs tracking-[0.14em] uppercase text-cel-charcoal/75">
                  <p>{event.time}</p>
                  <p>{event.venue}</p>
                  <p>{event.capacity} capacity</p>
                </div>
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

export default Events;
