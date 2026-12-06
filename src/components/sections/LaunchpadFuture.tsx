"use client";

import { Box, Grid, Typography } from "@mui/material";
import {
  Laptop,
  Users2,
  Briefcase,
  Award,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { launchpadFutureImage } from "@/data/images";
import type { ElementType } from "react";

interface Benefit {
  icon: ElementType;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: Laptop,
    title: "Hands-on Learning",
    description:
      "Gain practical skills with real-world projects.",
  },
  {
    icon: Users2,
    title: "Expert Mentorship",
    description:
      "Learn from industry professionals and experienced educators.",
  },
  {
    icon: Briefcase,
    title: "Career Opportunities",
    description:
      "Access internships, scholarships and future job opportunities.",
  },
  {
    icon: Award,
    title: "Certificate of Completion",
    description:
      "Get recognized for your skills and achievements.",
  },
];

export default function LaunchpadFuture() {
  return (
    <section id="why-it-matters" style={{ background: "#FFFFFF" }}>
      <SectionContainer>
        <Reveal>
          <Box
            sx={{
              borderRadius: { xs: 3, md: 4 },
              overflow: "hidden",
              border: "1px solid rgba(11,92,173,0.1)",
              boxShadow: "0 8px 30px rgba(3,38,74,0.06)",
            }}
          >
            <Grid
              container
              spacing={{ xs: 0, md: 0 }}
              alignItems="stretch"
              direction={{ xs: "column", md: "row" }}
            >
              <Grid item xs={12} md={5} sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    position: "relative",
                    height: "100%",
                    minHeight: { xs: 380, sm: 440, md: "unset" },
                  }}
                >
                  <Box
                    component="img"
                    src={launchpadFutureImage}
                    alt="Nigerian secondary-school student focused on building digital projects"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 38%",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.4) 100%), linear-gradient(90deg, rgba(3,38,74,0) 70%, rgba(3,38,74,0.18) 100%)",
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} md={7} sx={{ minWidth: 0 }}>
                <Box
                  sx={{
                    p: { xs: 4, sm: 6, md: 7, lg: 8 },
                    bgcolor: "#FFFFFF",
                    height: "100%",
                  }}
                >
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
                      WHY IT MATTERS
                    </Typography>
                  </Reveal>

                  <Reveal delay={0.06}>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#03264A",
                        fontSize: {
                          xs: "1.8rem",
                          sm: "2.2rem",
                          md: "2.6rem",
                        },
                        lineHeight: 1.15,
                        mb: 3,
                      }}
                    >
                      More Than a Challenge.
                      <br />
                      <Box component="span" sx={{ color: "#0B5CAD" }}>
                        A Launchpad for the Future.
                      </Box>
                    </Typography>
                  </Reveal>

                  <Reveal delay={0.12}>
                    <Typography
                      sx={{
                        color: "rgba(3, 38, 74, 0.72)",
                        fontSize: { xs: "0.98rem", md: "1.05rem" },
                        lineHeight: 1.8,
                        maxWidth: 560,
                        mb: { xs: 5, md: 6 },
                      }}
                    >
                      The ABDSC timeline is designed to help students build
                      skills, gain confidence and create real opportunities
                      for their future.
                    </Typography>
                  </Reveal>

                  <Grid container spacing={{ xs: 0, sm: 2, md: 3 }}>
                    {benefits.map((b, idx) => {
                      const Icon = b.icon;
                      return (
                        <Grid item xs={12} sm={6} key={b.title}>
                          <Reveal delay={0.18 + idx * 0.05}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: 2,
                                p: { xs: 2.25, sm: 2.5, md: 2.75 },
                                mb: { xs: idx === benefits.length - 1 ? 0 : 2, sm: 0 },
                                borderRadius: 3,
                                border: "1px solid rgba(11,92,173,0.1)",
                                bgcolor: "#F4F8FC",
                                transition:
                                  "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                                "&:hover": {
                                  transform: "translateY(-3px)",
                                  boxShadow:
                                    "0 16px 36px rgba(3, 38, 74, 0.08)",
                                  borderColor: "rgba(11,92,173,0.24)",
                                },
                              }}
                            >
                              <Box
                                sx={{
                                  width: { xs: 44, md: 48 },
                                  height: { xs: 44, md: 48 },
                                  borderRadius: "14px",
                                  bgcolor: "rgba(11,92,173,0.08)",
                                  color: "#0B5CAD",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  border: "1px solid rgba(11,92,173,0.12)",
                                }}
                              >
                                <Icon size={20} strokeWidth={2.1} />
                              </Box>
                              <Box minWidth={0}>
                                <Typography
                                  sx={{
                                    color: "#03264A",
                                    fontWeight: 800,
                                    fontSize: { xs: "0.94rem", md: "0.98rem" },
                                    lineHeight: 1.35,
                                    mb: 0.5,
                                  }}
                                >
                                  {b.title}
                                </Typography>
                                <Typography
                                  sx={{
                                    color: "rgba(3,38,74,0.68)",
                                    fontSize: "0.86rem",
                                    lineHeight: 1.62,
                                  }}
                                >
                                  {b.description}
                                </Typography>
                              </Box>
                            </Box>
                          </Reveal>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
