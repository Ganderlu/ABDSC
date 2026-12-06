import type { Metadata } from "next";
import Header from "@/components/sections/Header";
import FAQHero from "@/components/sections/FAQHero";
import FAQMain from "@/components/sections/FAQMain";
import FAQCTA from "@/components/sections/FAQCTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "FAQ — ABDSC Answers for Students, Schools & Parents",
  description:
    "Find answers to frequently asked questions about the Anambra Best Digital Student Challenge (ABDSC) — registration, tracks, timeline, certification, opportunities and support.",
};

export default function FAQPage() {
  return (
    <>
      <Header activeNavKey="faq" />
      <main>
        <FAQHero />
        <FAQMain />
        <FAQCTA />
      </main>
      <Footer />
    </>
  );
}
