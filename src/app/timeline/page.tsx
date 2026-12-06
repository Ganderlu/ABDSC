import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import TimelineHero from "@/components/sections/TimelineHero";
import KeyDatesMilestones from "@/components/sections/KeyDatesMilestones";
import LaunchpadFuture from "@/components/sections/LaunchpadFuture";
import SchoolPotentialCTA from "@/components/sections/SchoolPotentialCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Timeline — ABDSC 8-Stage Path from Registration to Fellowship",
  description:
    "Explore the complete ABDSC timeline: School Registration, Student Selection, Digital Assessment, Intensive Training, Project Showcase, Final Examination, Empowerment & Internship, and Graduation & Fellowship.",
};

export default function TimelinePage() {
  return (
    <>
      <Header activeNavKey="timeline" />
      <main>
        <TimelineHero />
        <KeyDatesMilestones />
        <LaunchpadFuture />
        <SchoolPotentialCTA />
      </main>
      <Footer />
    </>
  );
}
