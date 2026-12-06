import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import RegisterHero from "@/components/sections/RegisterHero";
import RegistrationArea from "@/components/sections/RegistrationArea";
import SchoolPotentialCTA from "@/components/sections/SchoolPotentialCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Register Your School — ABDSC Anambra Best Digital Student Challenge",
  description:
    "Register your secondary school for the Anambra Best Digital Student Challenge (ABDSC). Give your students access to quality digital education, expert mentorship, career opportunities and official certifications.",
};

export default function RegisterYourSchoolPage() {
  return (
    <>
      <Header activeNavKey="register" />
      <main>
        <RegisterHero />
        <RegistrationArea />
        <SchoolPotentialCTA />
      </main>
      <Footer />
    </>
  );
}
