"use client";

import { Grid } from "@mui/material";
import {
  School,
  GraduationCap,
  Handshake,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import AudienceCard from "@/components/ui/AudienceCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";
import { audienceCards } from "@/data/sections";

const icons = [School, GraduationCap, Handshake];

export default function AudienceCards() {
  return (
    <section id="partners" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="WHO IT'S FOR"
            title="Built for Schools, Students, and Partners."
            subtitle="Three audiences, one shared goal — digital empowerment for Anambra's next generation."
            center
          />
        </Reveal>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {audienceCards.map((card, idx) => {
            const Icon = icons[idx];
            const cta =
              idx === 0 ? (
                <PrimaryButton
                  showArrow
                  fullWidth
                  href="/register-your-school"
                >
                  Register Your School
                </PrimaryButton>
              ) : idx === 1 ? (
                <SecondaryButton showArrow fullWidth href="/how-it-works">
                  Explore the Programme
                </SecondaryButton>
              ) : (
                <SecondaryButton showArrow fullWidth href="/partners">
                  Become a Partner
                </SecondaryButton>
              );
            return (
              <Grid key={card.title} item xs={12} md={4}>
                <Reveal delay={0.08 * idx}>
                  <AudienceCard
                    icon={Icon}
                    title={card.title}
                    bullets={card.bullets}
                    cta={cta}
                    sx={{
                      background:
                        idx === 2
                          ? "linear-gradient(180deg,#03264A 0%,#062B55 100%)"
                          : "#fff",
                      color: idx === 2 ? "#fff" : undefined,
                      "& .MuiTypography-h5": {
                        color: idx === 2 ? "#fff" : "#03264A",
                      },
                    }}
                  />
                </Reveal>
              </Grid>
            );
          })}
        </Grid>
      </SectionContainer>
    </section>
  );
}
