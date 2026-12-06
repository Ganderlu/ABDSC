import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import About from "@/components/sections/About";
import HowItWorks from "@/components/sections/HowItWorks";
import DigitalTracks from "@/components/sections/DigitalTracks";
import DigitalAcademy from "@/components/sections/DigitalAcademy";
import Roadmap from "@/components/sections/Roadmap";
import Challenge from "@/components/sections/Challenge";
import TalentPipeline from "@/components/sections/TalentPipeline";
import Community from "@/components/sections/Community";
import AudienceCards from "@/components/sections/AudienceCards";
import ProgrammeTimeline from "@/components/sections/ProgrammeTimeline";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header activeNavKey="home" />
      <main>
        <Hero />
        <Impact />
        <About />
        <HowItWorks />
        <DigitalTracks />
        <DigitalAcademy />
        <Roadmap />
        <Challenge />
        <TalentPipeline />
        <Community />
        <AudienceCards />
        <ProgrammeTimeline />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
