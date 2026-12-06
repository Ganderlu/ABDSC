import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import DigitalTracksHero from "@/components/sections/DigitalTracksHero";
import ChooseYourTrack from "@/components/sections/ChooseYourTrack";
import MoreThanSkills from "@/components/sections/MoreThanSkills";
import TracksCTA from "@/components/sections/TracksCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Digital Tracks — ABDSC 8 Specialised Career Pathways",
  description:
    "Explore 8 specialised ABDSC Digital Tracks: Software Development, AI & Emerging Technology, UI/UX Design, Cybersecurity, Digital Marketing, Data & Analytics, Graphics & Creative Design, and Entrepreneurship.",
};

export default function DigitalTracksPage() {
  return (
    <>
      <Header activeNavKey="tracks" />
      <main>
        <DigitalTracksHero />
        <ChooseYourTrack />
        <MoreThanSkills />
        <TracksCTA />
      </main>
      <Footer />
    </>
  );
}
