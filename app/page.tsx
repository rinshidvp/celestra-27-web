import FlightMetamorphosisIntro from "@/util/components/FlightMetamorphosisIntro";
import Hero from "@/util/components/Hero";
import MetricsBand from "@/util/components/MetricsBand";
import PosterReel from "@/util/components/PosterReel";
import {
  AboutEditorialSection,
  EditorialIndexSection,
} from "@/util/components/HomeEditorialBands";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <FlightMetamorphosisIntro />
      <Hero />
      <MetricsBand />
      <EditorialIndexSection />
      <PosterReel />
      <AboutEditorialSection />
    </div>
  );
}
