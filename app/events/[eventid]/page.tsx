"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import events from "@/util/Data/Event";

interface Event {
    id: number;
    title: string;
    description: string;
    image: string;
    time: string;
    venue: string;
    capacity: number;
    amount: number[];
    Coordinator: string[][];
    is_open: boolean;
    link: string;
}

const EventDetails: React.FC = () => {
    const params = useParams();
    const id = params?.eventid as string;
    const event = events[parseInt(id || "0")] as Event;
    const [registrationCount, setRegistrationCount] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [availableSpots, setAvailableSpots] = useState<number>(0);

    useEffect(() => {
        const fetchRegistrationCount = async () => {
            if (!event?.link) return;

            try {
                const response = await fetch(`/api/registerdetail?eventname=${event.link}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch registration count");
                }

                const data = await response.json();
                const count = data.count || 0;
                setRegistrationCount(count);

                const spots = event.capacity - count;
                setAvailableSpots(Math.max(0, spots));
            } catch (error) {
                console.error("Error fetching registration count:", error);
                setRegistrationCount(0);
                setAvailableSpots(event.capacity);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRegistrationCount();
    }, [event?.link, availableSpots, registrationCount]);

    if (!event) {
        return (
            <h2 className="pt-32 text-center font-display text-3xl text-cel-blue">
                Event not found
            </h2>
        );
    }

    const renderRegistrationButton = () => {
        if (isLoading) {
            return (
                <button className="mt-8 w-full border border-cel-charcoal/20 py-4 text-[11px] tracking-[0.28em] uppercase">
                    Loading...
                </button>
            );
        }

        if (!event.is_open || availableSpots <= 0) {
            return (
                <button className="mt-8 w-full bg-cel-charcoal py-4 text-[11px] tracking-[0.28em] uppercase text-cel-cream">
                    Registration Closed
                </button>
            );
        }

        return (
            <Link href={`/Register/${event.link}?type=event`} className="mt-8 block">
                <button className="cta-pill w-full justify-center">Register</button>
            </Link>
        );
    };

    return (
        <div className="relative min-h-screen bg-cel-off text-cel-charcoal">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-32 md:grid-cols-12 md:pt-40">
                <div className="md:col-span-5">
                    <p className="label-kicker text-cel-blue">Event dossier</p>
                    <div className="img-offset mt-6 overflow-hidden bg-cel-cream">
                        <img
                            src={event.image}
                            alt={event.title}
                            className="h-auto w-full object-cover"
                        />
                    </div>
                </div>

                <div className="md:col-span-7">
                    <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">{event.title}</h1>
                    <p className="mt-8 whitespace-pre-line text-base leading-relaxed text-cel-charcoal/75">
                        {event.description}
                    </p>

                    <div className="mt-10 grid gap-6 border-y border-cel-charcoal/15 py-8 sm:grid-cols-3">
                        <div>
                            <p className="label-kicker text-cel-blue">Date & Time</p>
                            <p className="mt-3 text-sm">{event.time}</p>
                        </div>
                        <div>
                            <p className="label-kicker text-cel-blue">Venue</p>
                            <p className="mt-3 text-sm">{event.venue}</p>
                        </div>
                        <div>
                            <p className="label-kicker text-cel-blue">Capacity</p>
                            <p className="mt-3 text-sm">{event.capacity} Participants</p>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="font-display text-2xl">Registration Fee</h3>
                        <ul className="mt-4 space-y-2 text-sm text-cel-charcoal/70">
                            <li>IEI Members (TKMCE & Non-TKMCE): Rs{event.amount[2]}</li>
                            <li>Non-IEI Members (TKMCE): Rs{event.amount[1]}</li>
                            <li>Non-TKMCE Participants (Non-TKMCE): Rs{event.amount[0]}</li>
                        </ul>
                    </div>

                    <h2 className="font-display mt-10 text-2xl">Coordinator</h2>
                    <div className="mt-4 flex w-full justify-between gap-6 text-sm">
                        <div className="flex flex-col">
                            <h3>{event.Coordinator[0][0]}</h3>
                            <h3>{event.Coordinator[0][1]}</h3>
                        </div>
                        <div className="flex flex-col">
                            <h3>{event.Coordinator[1][0]}</h3>
                            <h3>{event.Coordinator[1][1]}</h3>
                        </div>
                    </div>

                    {renderRegistrationButton()}

                    <div className="mt-8">
                        <Link
                            href="/events"
                            className="text-[11px] tracking-[0.28em] uppercase text-cel-blue hover:text-cel-deep"
                        >
                            ← Back to Events
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
