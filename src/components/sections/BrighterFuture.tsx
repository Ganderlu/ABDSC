"use client";

import { Box, Grid, Typography } from "@mui/material";
import { Users, School, Map as MapIcon } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import type { ElementType } from "react";

interface ImpactCard {
  icon: ElementType;
  title: string;
  description: string;
  accent: string;
}

const impactCards: ImpactCard[] = [
  {
    icon: Users,
    title: "Empowered Students",
    description:
      "Gain in-demand skills, confidence and career opportunities.",
    accent: "#12B8E8",
  },
  {
    icon: School,
    title: "Stronger Schools",
    description:
      "Access to digital resources, trained talent and innovation.",
    accent: "#0B5CAD",
  },
  {
    icon: MapIcon,
    title: "A Thriving Anambra State",
    description:
      "More digital professionals, more innovation and sustainable growth.",
    accent: "#F7C62F",
  },
];

export default function BrighterFuture() {
  return (
    <section id="brighter-future" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <Box
            sx={{
              borderRadius: { xs: 3, md: 4 },
              background: "rgba(11,92,173,0.05)",
              border: "1px solid rgba(11,92,173,0.08)",
              p: { xs: 4, sm: 5, md: 7 },
            }}
          >
            <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
              <Grid item xs={12} md={4}>
                <Typography
                  sx={{
                    color: "#0B5CAD",
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontSize: { xs: 11, md: 12.5 },
                    mb: 2,
                  }}
                >
                  THE BIGGER PICTURE
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 800,
                    color: "#03264A",
                    fontSize: {
                      xs: "1.8rem",
                      sm: "2.2rem",
                      md: "2.4rem",
                    },
                    lineHeight: 1.18,
                    mb: 2.5,
                  }}
                >
                  Building a Brighter Future for Anambra
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(3, 38, 74, 0.72)",
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    lineHeight: 1.8,
                    maxWidth: 440,
                  }}
                >
                  Every step of the ABDSC journey contributes to a stronger
                  workforce, a more innovative digital economy and a brighter
                  future for Anambra State.
                </Typography>
              </Grid>

              <Grid item xs={12} md={8}>
                <Grid container spacing={{ xs: 2.5, sm: 3, md: 4 }}>
                  {impactCards.map((c, idx) => {
                    const Icon = c.icon;
                    return (
                      <Grid item xs={12} sm={4} key={c.title}>
                        <Reveal delay={0.08 * idx}>
                          <Box
                            sx={{
                              height: "100%",
                              p: { xs: 2.5, sm: 3, md: 3.5 },
                              borderRadius: 3,
                              bgcolor: "#FFFFFF",
                              border: "1px solid rgba(3,38,74,0.06)",
                              boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                              transition:
                                "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                              "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow:
                                  "0 18px 40px rgba(3, 38, 74, 0.10)",
                                borderColor: `${c.accent}33`,
                              },
                            }}
                          >
                            <Box
                              sx={{
                                width: 48,
                                height: 48,
                                borderRadius: "14px",
                                bgcolor: `${c.accent}14`,
                                color: c.accent,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2.5,
                              }}
                            >
                              <Icon size={24} strokeWidth={2.1} />
                            </Box>
                            <Typography
                              sx={{
                                fontWeight: 800,
                                color: "#03264A",
                                fontSize: { xs: "1rem", md: "1.05rem" },
                                mb: 1.25,
                                lineHeight: 1.3,
                              }}
                            >
                              {c.title}
                            </Typography>
                            <Typography
                              sx={{
                                color: "rgba(3, 38, 74, 0.7)",
                                fontSize: "0.92rem",
                                lineHeight: 1.7,
                              }}
                            >
                              {c.description}
                            </Typography>
                          </Box>
                        </Reveal>
                      </Grid>
                    );
                  })}
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
