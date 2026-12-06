"use client";

import { Box, Grid } from "@mui/material";
import {
  Building2,
  Users,
  FileCheck2,
  GraduationCap,
  ClipboardList,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import StepCard from "@/components/ui/StepCard";
import Reveal from "@/components/ui/Reveal";
import { howItWorksSteps } from "@/data/sections";

const stepIcons = [
  Building2,
  Users,
  FileCheck2,
  GraduationCap,
  ClipboardList,
  Sparkles,
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="HOW IT WORKS"
            title="A Simple 6-Step Journey"
            center
          />
        </Reveal>

        <Box sx={{ position: "relative" }}>
          <Box
            sx={{
              display: { xs: "none", lg: "block" },
              position: "absolute",
              top: 82,
              left: 48,
              right: 48,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(247,198,47,0.7) 0%, rgba(12,92,173,0.35) 50%, rgba(247,198,47,0.7) 100%)",
              borderRadius: 2,
              zIndex: 0,
            }}
          />
          <Grid container spacing={{ xs: 5, md: 4, lg: 3 }}>
            {howItWorksSteps.map((step, idx) => {
              const Icon = stepIcons[idx];
              return (
                <Grid
                  key={step.number}
                  item
                  xs={12}
                  sm={6}
                  lg={4}
                  xl={2}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <Reveal delay={0.05 * idx}>
                    <StepCard
                      number={step.number}
                      icon={Icon}
                      title={step.title}
                      description={step.description}
                    />
                    {idx !== howItWorksSteps.length - 1 && (
                      <Box
                        sx={{
                          display: { xs: "flex", xl: "none" },
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#0B5CAD",
                          my: 2,
                        }}
                      >
                        <ArrowRight size={22} />
                      </Box>
                    )}
                  </Reveal>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </SectionContainer>
    </section>
  );
}
