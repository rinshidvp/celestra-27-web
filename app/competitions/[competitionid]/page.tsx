"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import competitions from "@/util/Data/competitions";

interface Competition {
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

const CompetitionDetails: React.FC = () => {
    const { competitionid } = useParams<{ competitionid: string }>();
    const event = competitions[parseInt(competitionid) || 0] as Competition;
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
    }, [event?.link, event?.capacity]);

    if (!event) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center bg-cel-cream px-6 pt-32 pb-24 text-center text-cel-charcoal">
                <p className="label-kicker text-cel-deep">Catalogue · 02</p>
                <h1 className="font-display mt-4 text-4xl md:text-5xl">Competition not found</h1>
                <p className="mt-4 max-w-md text-base text-cel-charcoal/80">
                    The competition you are looking for does not exist or has been moved.
                </p>
                <Link href="/competitions" className="cta-pill mt-8">
                    Back to Competitions
                </Link>
            </div>
        );
    }

    const renderRegistrationButton = () => {
        if (isLoading) {
            return (
                <button
                    type="button"
                    disabled
                    aria-busy="true"
                    className="mt-8 w-full min-h-12 cursor-wait border border-cel-charcoal/20 bg-cel-off/60 py-4 text-xs font-medium tracking-[0.2em] uppercase text-cel-charcoal/70"
                >
                    Checking availability…
                </button>
            );
        }

        if (!event.is_open || availableSpots <= 0) {
            return (
                <button
                    type="button"
                    disabled
                    className="mt-8 w-full min-h-12 cursor-not-allowed border border-cel-charcoal/20 bg-cel-charcoal/10 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-cel-charcoal/70"
                >
                    Registration Closed
                </button>
            );
        }

        return (
            <Link
                href={`/register/${event.link}?type=competition`}
                className="cta-pill mt-8 w-full justify-center"
            >
                Register
            </Link>
        );
    };

    return (
        <div className="relative min-h-screen bg-cel-cream text-cel-charcoal">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-28 sm:px-6 md:grid-cols-12 md:gap-12 md:pb-24 md:pt-40">
                <div className="md:col-span-5">
                    <p className="label-kicker text-cel-deep">Competition dossier</p>
                    <div className="mx-auto mt-5 max-w-[260px] pr-2.5 pb-2.5 sm:max-w-[320px] md:mx-0 md:mt-6 md:max-w-none md:pr-[18px] md:pb-[18px]">
                        <div className="aspect-[4/5] overflow-hidden border border-cel-charcoal/15 bg-cel-off shadow-[10px_10px_0_0_var(--cel-yellow)] md:shadow-[18px_18px_0_0_var(--cel-yellow)]">
                            <img
                                src={event.image}
                                alt={event.title}
                                width={600}
                                height={750}
                                className="h-full w-full object-contain"
                            />
                        </div>
                    </div>
                </div>

                <div className="md:col-span-7">
                    <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
                        {event.title}
                    </h1>
                    <p className="mt-8 max-w-prose whitespace-pre-line text-base leading-relaxed text-cel-charcoal/85">
                        {event.description}
                    </p>

                    <div className="mt-10 grid gap-6 border-y border-cel-charcoal/15 py-8 sm:grid-cols-3">
                        <div>
                            <p className="label-kicker text-cel-deep">Date &amp; Time</p>
                            <p className="mt-3 text-base">{event.time}</p>
                        </div>
                        <div>
                            <p className="label-kicker text-cel-deep">Venue</p>
                            <p className="mt-3 text-base">{event.venue}</p>
                        </div>
                        <div>
                            <p className="label-kicker text-cel-deep">Capacity</p>
                            <p className="mt-3 text-base">{event.capacity} Participants</p>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h2 className="font-display text-2xl">Registration Fee</h2>
                        <ul className="mt-4 space-y-2 text-base text-cel-charcoal/85">
                            <li>TKMCE Participants: ₹{event.amount[1]}</li>
                            <li>Non-TKMCE Participants: ₹{event.amount[0]}</li>
                        </ul>
                    </div>

                    <div className="mt-10">
                        <h2 className="font-display text-2xl">Coordinators</h2>
                        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {event.Coordinator.map(([name, phone], idx) => (
                                <div key={idx} className="border-l-2 border-cel-deep/40 pl-4">
                                    <p className="text-base font-medium text-cel-charcoal">{name}</p>
                                    <a
                                        href={`tel:${phone}`}
                                        className="mt-1 inline-flex min-h-10 items-center text-sm text-cel-deep hover:text-cel-charcoal transition-colors"
                                    >
                                        {phone}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>

                    {renderRegistrationButton()}

                    <div className="mt-8">
                        <Link
                            href="/competitions"
                            className="inline-flex min-h-11 items-center py-2 text-xs font-semibold tracking-[0.2em] uppercase text-cel-deep hover:text-cel-charcoal transition-colors"
                        >
                            ← Back to Competitions
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompetitionDetails;
