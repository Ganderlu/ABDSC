"use client";

import { Box, Grid, Typography } from "@mui/material";
import {
  Cog,
  Users2,
  Briefcase,
  Award,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { moreThanSkillsImage } from "@/data/images";
import type { ElementType } from "react";

interface Benefit {
  icon: ElementType;
  title: string;
  sub?: string;
}

const benefits: Benefit[] = [
  { icon: Cog, title: "Hands-on Experience" },
  { icon: Users2, title: "Expert Mentors" },
  { icon: Briefcase, title: "Real-World Projects" },
  { icon: Award, title: "Certificate of Completion" },
];

export default function MoreThanSkills() {
  return (
    <section id="why-join" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Grid
          container
          spacing={{ xs: 7, md: 10 }}
          alignItems="center"
          direction={{ xs: "column-reverse", md: "row" }}
        >
          <Grid item xs={12} md={5}>
            <Reveal>
              <Box
                sx={{
                  position: "relative",
                  borderRadius: { xs: 3, md: 4 },
                  overflow: "hidden",
                  boxShadow: "0 30px 80px rgba(3, 38, 74, 0.28)",
                  border: "1px solid rgba(3,38,74,0.08)",
                }}
              >
                <Box
                  component="img"
                  src={moreThanSkillsImage}
                  alt="African secondary-school student building digital projects on laptop"
                  sx={{
                    width: "100%",
                    height: { xs: 380, sm: 460, md: 520 },
                    objectFit: "cover",
                    objectPosition: "center 40%",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.42) 100%)",
                  }}
                />
              </Box>
            </Reveal>
          </Grid>

          <Grid item xs={12} md={7}>
            <Reveal>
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
                WHY JOIN
              </Typography>
            </Reveal>

            <Reveal delay={0.08}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                    md: "2.8rem",
                  },
                  lineHeight: 1.15,
                  mb: 3,
                  "& .accent": { color: "#F7C62F" },
                }}
              >
                More Than Skills.
                <br />
                <span className="accent">A Brighter Future.</span>
              </Typography>
            </Reveal>

            <Reveal delay={0.14}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  fontSize: { xs: "1rem", md: "1.05rem" },
                  lineHeight: 1.8,
                  maxWidth: 560,
                  mb: { xs: 5, md: 6 },
                }}
              >
                The Digital Tracks go beyond classroom learning. You&apos;ll
                gain practical experience, build your portfolio and get
                opportunities to stand out in the digital world.
              </Typography>
            </Reveal>

            <Grid container spacing={{ xs: 3, md: 4 }}>
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <Grid item xs={6} md={3} key={b.title}>
                    <Reveal delay={0.2 + idx * 0.05}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          gap: 1.5,
                          p: { xs: 2.25, sm: 2.5, md: 2.75 },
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
                            borderColor: "rgba(11,92,173,0.2)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: { xs: 48, md: 52 },
                            height: { xs: 48, md: 52 },
                            borderRadius: "50%",
                            bgcolor: "rgba(11,92,173,0.08)",
                            color: "#0B5CAD",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid rgba(11,92,173,0.12)",
                          }}
                        >
                          <Icon size={22} strokeWidth={2.1} />
                        </Box>
                        <Typography
                          sx={{
                            color: "#03264A",
                            fontWeight: 700,
                            fontSize: { xs: "0.92rem", md: "0.98rem" },
                            lineHeight: 1.35,
                          }}
                        >
                          {b.title}
                        </Typography>
                      </Box>
                    </Reveal>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>
        </Grid>
      </SectionContainer>
    </section>
  );
}
