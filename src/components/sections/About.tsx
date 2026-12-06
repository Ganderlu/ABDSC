"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { aboutStudentImage } from "@/data/images";

export default function About() {
  return (
    <section id="about">
      <SectionContainer>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 8, md: 10 }}
          alignItems="center"
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Reveal>
              <SectionTitle
                eyebrow="About ABDSC"
                title={
                  <>
                    More Than a Competition.
                    <br />
                    It&apos;s a{" "}
                    <span style={{ color: "#0B5CAD" }}>
                      Talent Development Pipeline.
                    </span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.75)",
                  lineHeight: 1.8,
                  fontSize: { xs: 15.5, md: 17 },
                  maxWidth: 540,
                  mb: 4,
                }}
              >
                The Anambra Best Digital Student Challenge (ABDSC) is a
                comprehensive programme designed to identify, train, certify and
                empower exceptional digital talents from secondary schools
                across Anambra State. We are not just teaching digital skills —
                we are building a generation of innovators, creators and leaders
                for a digitally driven future.
              </Typography>
            </Reveal>
            <Reveal delay={0.16}>
              <Box
                component="a"
                href="#how-it-works"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.25,
                  px: 3.25,
                  py: 1.75,
                  borderRadius: "14px",
                  background: "#03264A",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(3, 38, 74, 0.18)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    background: "#062B55",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Learn More About Us
                <ArrowRight size={18} />
              </Box>
            </Reveal>
          </Box>

          <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
            <Reveal delay={0.12}>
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
                  src={aboutStudentImage}
                  alt="Nigerian secondary-school student using a tablet"
                  sx={{
                    width: "100%",
                    height: { xs: 400, md: 520, lg: 580 },
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(3,38,74,0.1) 0%, rgba(3,38,74,0.0) 40%, rgba(3,38,74,0.35) 100%)",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    right: { xs: 20, md: 36 },
                    top: { xs: 24, md: 44 },
                    color: "#fff",
                    maxWidth: 220,
                    textAlign: "right",
                  }}
                >
                  {[
                    "Real Skills",
                    "Real Projects",
                    "Real Opportunities",
                  ].map((line, idx) => (
                    <Typography
                      key={line}
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: 22, md: 28 },
                        lineHeight: 1.18,
                        mb: 0.5,
                        color: idx === 0 ? "#F7C62F" : "#fff",
                        fontStyle: "italic",
                        letterSpacing: "0.01em",
                        textShadow: "0 6px 20px rgba(3,38,74,0.4)",
                      }}
                    >
                      {line}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Stack>
      </SectionContainer>
    </section>
  );
}
