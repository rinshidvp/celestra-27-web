import FlightMetamorphosisIntro from "@/util/components/FlightMetamorphosisIntro";
import Hero from "@/util/components/Hero";
import MetricsBand from "@/util/components/MetricsBand";
import EditorialMarquee from "@/util/components/EditorialMarquee";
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
      <EditorialMarquee />
      <EditorialIndexSection />
      <PosterReel />
      <AboutEditorialSection />
    </div>
  );
}
