import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import PartnersHero from "@/components/sections/PartnersHero";
import PartnersValue from "@/components/sections/PartnersValue";
import PartnersLogos from "@/components/sections/PartnersLogos";
import PartnerBenefits from "@/components/sections/PartnerBenefits";
import PartnerTiers from "@/components/sections/PartnerTiers";
import PartnersCTA from "@/components/sections/PartnersCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Partners & Sponsors — ABDSC",
  description:
    "Partner with the Anambra Best Digital Student Challenge (ABDSC). Join schools, technology companies, corporate sponsors and government bodies building Anambra's digital talent pipeline.",
};

export default function PartnersPage() {
  return (
    <>
      <Header activeNavKey="partners" />
      <main>
        <PartnersHero />
        <PartnersValue />
        <PartnersLogos />
        <PartnerBenefits />
        <PartnerTiers />
        <PartnersCTA />
      </main>
      <Footer />
    </>
  );
}
