"use client";

import { Box, Grid, Typography } from "@mui/material";
import {
  Target,
  Users2,
  Award,
  ShieldCheck,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { whyItWorksImage } from "@/data/images";
import type { ElementType } from "react";

interface Benefit {
  icon: ElementType;
  title: string;
}

const benefits: Benefit[] = [
  { icon: Target, title: "Structured Learning" },
  { icon: Users2, title: "Expert Mentorship" },
  { icon: Award, title: "Real-World Projects" },
  { icon: ShieldCheck, title: "Certification & Opportunities" },
];

export default function WhyItWorks() {
  return (
    <section id="why-it-works" style={{ background: "#FFFFFF" }}>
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
                  src={whyItWorksImage}
                  alt="African secondary-school student learning digital skills on laptop"
                  sx={{
                    width: "100%",
                    height: { xs: 380, sm: 460, md: 520 },
                    objectFit: "cover",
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
                <Box
                  sx={{
                    position: "absolute",
                    right: { xs: 18, sm: 28 },
                    top: { xs: 18, sm: 28 },
                    textAlign: "right",
                  }}
                >
                  {[
                    { text: "Learn", color: "#fff" },
                    { text: "Build", color: "#fff" },
                    { text: "Grow", color: "#F7C62F" },
                  ].map((item) => (
                    <Typography
                      key={item.text}
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: 26, sm: 32, md: 34 },
                        lineHeight: 1.2,
                        color: item.color,
                        fontStyle: "italic",
                        textShadow: "0 8px 26px rgba(3,38,74,0.55)",
                      }}
                    >
                      {item.text}
                    </Typography>
                  ))}
                </Box>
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
                WHY IT WORKS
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
                }}
              >
                A Focused Path to Success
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
                Our 6-step journey is designed to provide the right mix of
                learning, hands-on experience and mentorship, so every
                participant can reach their full potential.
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
                          alignItems: { xs: "flex-start", md: "center" },
                          textAlign: { xs: "left", md: "center" },
                          gap: 1.75,
                          transition: "transform 0.3s ease",
                          "&:hover": {
                            transform: "translateY(-3px)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: { xs: 52, md: 60 },
                            height: { xs: 52, md: 60 },
                            borderRadius: "50%",
                            bgcolor: "rgba(11,92,173,0.08)",
                            color: "#0B5CAD",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid rgba(11,92,173,0.12)",
                          }}
                        >
                          <Icon size={24} strokeWidth={2.1} />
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
