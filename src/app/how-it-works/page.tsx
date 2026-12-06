import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import HowItWorksHero from "@/components/sections/HowItWorksHero";
import SixStepJourney from "@/components/sections/SixStepJourney";
import WhyItWorks from "@/components/sections/WhyItWorks";
import BrighterFuture from "@/components/sections/BrighterFuture";
import JourneyCTA from "@/components/sections/JourneyCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "How It Works — ABDSC 6-Step Journey to Digital Excellence",
  description:
    "Discover the clear 6-step journey behind ABDSC — from School Registration and Student Selection through Digital Assessment, Intensive Training, Final Examination, to Empowerment & Fellowship.",
};

export default function HowItWorksPage() {
  return (
    <>
      <Header activeNavKey="how" />
      <main>
        <HowItWorksHero />
        <SixStepJourney />
        <WhyItWorks />
        <BrighterFuture />
        <JourneyCTA />
      </main>
      <Footer />
    </>
  );
}
