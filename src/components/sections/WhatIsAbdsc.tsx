"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import {
  Search,
  GraduationCap,
  Trophy,
  Award,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { aboutPageWhatIsImage } from "@/data/images";

const steps = [
  {
    icon: Search,
    title: "Discover",
    subtitle: "Hidden Talents",
    color: "#0B5CAD",
    desc: "We identify gifted students with aptitude and passion for technology from every corner of Anambra State.",
  },
  {
    icon: GraduationCap,
    title: "Train",
    subtitle: "with Experts",
    color: "#0B5CAD",
    desc: "Students undergo 6–7 months of structured, project-based training in digital tracks led by industry experts.",
  },
  {
    icon: Trophy,
    title: "Compete",
    subtitle: "& Showcase",
    color: "#0B5CAD",
    desc: "Students showcase projects, solve real-world challenges and compete in a rigorous examination.",
  },
  {
    icon: Award,
    title: "Certify",
    subtitle: "& Empower",
    color: "#0B5CAD",
    desc: "Top performers earn industry-grade certifications, mentorship and long-term empowerment support.",
  },
];

export default function WhatIsAbdsc() {
  return (
    <section id="what-is-abdsc" style={{ background: "#fff" }}>
      <SectionContainer>
        <Grid container spacing={{ xs: 8, md: 12 }} alignItems="center">
          <Grid item xs={12} md={5.5}>
            <Reveal>
              <Box
                sx={{
                  position: "relative",
                  borderRadius: { xs: 4, md: 5 },
                  overflow: "hidden",
                  boxShadow: "0 30px 80px rgba(3, 38, 74, 0.22)",
                  border: "1px solid rgba(3, 38, 74, 0.08)",
                }}
              >
                <Box
                  component="img"
                  src={aboutPageWhatIsImage}
                  alt="Nigerian secondary-school students collaborating on a laptop"
                  sx={{
                    width: "100%",
                    height: { xs: 420, md: 540, lg: 600 },
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(3,38,74,0.12) 0%, rgba(3,38,74,0.0) 40%, rgba(3,38,74,0.45) 100%)",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: { xs: 20, md: 32, lg: 40 },
                    bottom: { xs: 24, md: 40, lg: 52 },
                    px: 2.5,
                    py: 1.75,
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 14px 40px rgba(3,38,74,0.22)",
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "rgba(247,198,47,0.18)",
                      color: "#C99A10",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <GraduationCap size={18} strokeWidth={2.4} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        color: "#03264A",
                        fontSize: 13.5,
                        fontWeight: 800,
                        lineHeight: 1.2,
                      }}
                    >
                      Secondary Schools · Anambra State
                    </Typography>
                    <Typography
                      sx={{ color: "rgba(3,38,74,0.68)", fontSize: 12 }}
                    >
                      A statewide talent development initiative
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Reveal>
          </Grid>

          <Grid item xs={12} md={6.5}>
            <Reveal>
              <Typography
                sx={{
                  display: "inline-block",
                  bgcolor: "rgba(247, 198, 47, 0.14)",
                  color: "#C99A10",
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  px: 2.5,
                  py: 0.75,
                  borderRadius: "10px",
                  mb: 2.5,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                }}
              >
                Programme Overview
              </Typography>
            </Reveal>

            <Reveal delay={0.08}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  lineHeight: 1.15,
                  mb: 3,
                  "&::after": {
                    content: '""',
                    display: "block",
                    mt: 2.5,
                    width: 56,
                    height: 3,
                    borderRadius: 2,
                    background:
                      "linear-gradient(90deg, #F7C62F 0%, #E0B020 100%)",
                  },
                }}
              >
                What is ABDSC?
              </Typography>
            </Reveal>

            <Reveal delay={0.12}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.78)",
                  lineHeight: 1.8,
                  fontSize: { xs: 15.5, md: 17 },
                  mb: 2.5,
                }}
              >
                ABDSC is a statewide digital talent discovery and development
                programme for secondary school students in Anambra State.
              </Typography>
            </Reveal>
            <Reveal delay={0.16}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  lineHeight: 1.8,
                  fontSize: { xs: 15.5, md: 16.5 },
                  mb: { xs: 6, md: 8 },
                }}
              >
                It combines structured digital training, hands-on projects,
                mentorship and a final examination to identify and nurture the
                next generation of innovators, creators and leaders.
              </Typography>
            </Reveal>

            <Grid
              container
              spacing={{ xs: 3, sm: 4, md: 4 }}
              columns={{ xs: 2, sm: 4, md: 4 }}
            >
              {steps.map((s, i) => (
                <Grid item xs={1} sm={1} md={1} key={s.title}>
                  <Reveal delay={0.2 + i * 0.06}>
                    <Stack
                      alignItems="flex-start"
                      spacing={1.5}
                      sx={{
                        px: { xs: 0, sm: 0.5, md: 0 },
                      }}
                    >
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: "16px",
                          background:
                            "linear-gradient(135deg, rgba(3,38,74,0.95) 0%, #062B55 100%)",
                          color: "#F7C62F",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 10px 28px rgba(3,38,74,0.22)",
                          border: "1px solid rgba(247,198,47,0.2)",
                        }}
                      >
                        <s.icon size={24} strokeWidth={2.2} />
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 800,
                            fontSize: 16,
                            color: "#03264A",
                            lineHeight: 1.2,
                          }}
                        >
                          {s.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 13,
                            color: "#0B5CAD",
                            fontWeight: 600,
                          }}
                        >
                          {s.subtitle}
                        </Typography>
                      </Box>
                    </Stack>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </SectionContainer>
    </section>
  );
}
