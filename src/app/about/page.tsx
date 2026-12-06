import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import AboutHero from "@/components/sections/AboutHero";
import MissionVisionValues from "@/components/sections/MissionVisionValues";
import WhatIsAbdsc from "@/components/sections/WhatIsAbdsc";
import ImpactSection from "@/components/sections/ImpactSection";
import CommitmentBanner from "@/components/sections/CommitmentBanner";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About ABDSC — Anambra Best Digital Student Challenge",
  description:
    "Learn about ABDSC — a statewide digital talent discovery and development programme for secondary school students in Anambra State. Discover our mission, vision, values and lasting impact on students, schools, communities and Anambra State.",
};

export default function AboutPage() {
  return (
    <>
      <Header activeNavKey="about" />
      <main>
        <AboutHero />
        <MissionVisionValues />
        <WhatIsAbdsc />
        <ImpactSection />
        <CommitmentBanner />
      </main>
      <Footer />
    </>
  );
}
