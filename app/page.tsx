import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/util/components/Hero";
import Reveal from "@/util/components/Reveal";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <Hero />

      <section className="bg-cel-cream text-cel-charcoal">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 md:py-20">
          {[
            ["3000+", "Participants"],
            ["20+", "Events"],
            ["₹2L+", "Prize Pool"],
            ["48hrs", "Non-Stop"],
          ].map(([value, label], index) => (
            <Reveal key={label} delay={index * 90}>
              <p className="label-kicker text-cel-blue">{label}</p>
              <p className="font-display mt-3 text-5xl leading-none md:text-6xl">{value}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative bg-cel-off py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="label-kicker text-cel-blue">Index</p>
            <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[0.95] md:text-6xl">
              Three days of invention, competition, and atmosphere.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-cel-charcoal/10 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Technical Extravaganza",
                body: "Three days of cutting-edge workshops, competitions, and tech talks that push the boundaries of innovation.",
              },
              {
                n: "02",
                title: "Industry Leaders",
                body: "Connect with pioneers and thought leaders from top tech companies sharing their insights and experiences.",
              },
              {
                n: "03",
                title: "Epic Competitions",
                body: "Showcase your skills in hackathons, coding challenges, and project exhibitions with amazing prizes.",
              },
            ].map((item, index) => (
              <Reveal key={item.n} delay={index * 120} className="bg-cel-off p-8 md:p-10">
                <p className="font-display text-5xl text-cel-blue/30">{item.n}</p>
                <h3 className="font-display mt-6 text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cel-charcoal/70">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cel-charcoal text-cel-cream">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-6 py-24 md:grid-cols-12 md:py-32">
          <Reveal className="md:col-span-7">
            <p className="label-kicker text-cel-yellow">About</p>
            <h2 className="font-display mt-5 text-4xl leading-[0.95] md:text-6xl">
              About Celestra
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-cel-cream/75 md:text-lg">
              Celestra is more than just a technical festival — it&apos;s a celebration of
              innovation, creativity, and technological excellence. Born from the
              collaborative spirit of IEI TKMCE, we bring together the brightest minds in
              technology and engineering for an unforgettable experience of learning,
              competition, and growth.
            </p>
          </Reveal>
          <Reveal delay={140} className="md:col-span-5">
            <div className="border border-cel-cream/20 p-8">
              <p className="label-kicker text-cel-yellow">Where</p>
              <p className="mt-4 font-display text-3xl">TKM College of Engineering</p>
              <p className="mt-2 text-sm text-cel-cream/60">Kollam, Kerala</p>
              <div className="hairline my-8 bg-cel-cream" />
              <p className="text-sm leading-relaxed text-cel-cream/70">
                Enter through workshops and competitions — registration lives on each event
                page.
              </p>
              <Link href="/events" className="cta-pill mt-8">
                Browse events
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
