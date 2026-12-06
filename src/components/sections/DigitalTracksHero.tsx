"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";
import { digitalTracksHeroImage } from "@/data/images";

export default function DigitalTracksHero() {
  return (
    <section id="tracks-hero">
      <Box
        sx={{
          background:
            "linear-gradient(115deg, #03264A 0%, #062B55 50%, #073368 100%)",
          position: "relative",
          overflow: "hidden",
          isolation: "isolate",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, #03264A 0%, rgba(3,38,74,0.92) 30%, rgba(3,38,74,0.62) 58%, rgba(3,38,74,0.24) 100%)",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(60% 60% at 94% 14%, rgba(18,184,232,0.20) 0%, transparent 60%), radial-gradient(50% 50% at 6% 94%, rgba(247,198,47,0.18) 0%, transparent 62%)",
            },
          }}
        >
          <Box
            component="img"
            src={digitalTracksHeroImage}
            alt="Nigerian secondary-school students collaborating on laptops"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 30%",
              display: { xs: "none", md: "block" },
            }}
          />
        </Box>

        <Box
          sx={{
            position: "absolute",
            right: { md: 32, lg: 60, xl: 90 },
            top: { md: 40, lg: 72 },
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 0,
            zIndex: 1,
          }}
        >
          {[
            { text: "Learn", color: "#fff" },
            { text: "Build", color: "#fff" },
            { text: "Grow", color: "#F7C62F" },
          ].map((item, i) => (
            <Typography
              key={item.text}
              sx={{
                fontWeight: 700,
                fontSize: { md: 22, lg: 26, xl: 30 },
                lineHeight: 1.22,
                color: item.color,
                fontStyle: "italic",
                letterSpacing: "0.01em",
                textShadow: "0 8px 26px rgba(3,38,74,0.55)",
              }}
            >
              {item.text}
            </Typography>
          ))}
          <Box
            sx={{
              mt: 1.25,
              width: { md: 120, lg: 140 },
              height: 6,
              borderRadius: 3,
              background:
                "linear-gradient(90deg, transparent 0%, #F7C62F 40%, #F7C62F 100%)",
              transform: "skewX(-8deg)",
              opacity: 0.9,
            }}
          />
        </Box>

        <SectionContainer
          sx={{
            py: { xs: 9, md: 14, lg: 18 },
            position: "relative",
            zIndex: 2,
          }}
        >
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={{ xs: 8, lg: 10 }}
            alignItems="center"
          >
            <Box flex={1.05} sx={{ minWidth: 0 }}>
              <Reveal>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    fontSize: { xs: 11, md: 12.5 },
                    mb: 2.5,
                  }}
                >
                  DIGITAL TRACKS
                </Typography>
              </Reveal>

              <Reveal delay={0.08}>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "2.4rem",
                      sm: "3rem",
                      md: "3.6rem",
                      lg: "4rem",
                    },
                    lineHeight: 1.08,
                    fontWeight: 800,
                    color: "#fff",
                    mb: 3.5,
                    "& .accent": { color: "#F7C62F" },
                  }}
                >
                  Explore Your Passion.
                  <br />
                  <span className="accent">Build Your Future.</span>
                </Typography>
              </Reveal>

              <Reveal delay={0.16}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    fontSize: { xs: 16, md: 18 },
                    lineHeight: 1.75,
                    maxWidth: 580,
                    mb: 1.5,
                  }}
                >
                  The ABDSC Digital Tracks are designed to give secondary
                  school students hands-on learning in high-demand digital
                  skills. Choose your track, build real-world projects, and
                  gain the skills needed for a brighter future.
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.78)",
                    fontSize: { xs: 15.5, md: 17 },
                    lineHeight: 1.75,
                    maxWidth: 580,
                    mb: 5,
                  }}
                >
                  Practical, project-based learning paired with mentorship and
                  certification — so every student can discover and pursue the
                  digital career that fits them best.
                </Typography>
              </Reveal>

              <Reveal delay={0.24}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <PrimaryButton showArrow size="large" href="#register">
                    Register Your School
                  </PrimaryButton>
                  <SecondaryButton
                    transparent
                    size="large"
                    href="/how-it-works"
                    sx={{
                      borderColor: "rgba(255,255,255,0.42)",
                      color: "#fff",
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.08)",
                        borderColor: "rgba(255,255,255,0.72)",
                        color: "#fff",
                      },
                      "& .MuiButton-endIcon": { color: "#F7C62F" },
                    }}
                    endIcon={<ArrowRight size={18} />}
                  >
                    Learn How It Works
                  </SecondaryButton>
                </Stack>
              </Reveal>
            </Box>

            <Box
              flex={1}
              sx={{ minWidth: 0, width: "100%", position: "relative", zIndex: 1 }}
            >
              <Reveal delay={0.18}>
                <Box
                  sx={{
                    display: { xs: "block", md: "none" },
                    position: "relative",
                    borderRadius: { xs: 3, md: 4 },
                    overflow: "hidden",
                    boxShadow: "0 30px 80px rgba(3, 38, 74, 0.55)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Box
                    component="img"
                    src={digitalTracksHeroImage}
                    alt="Nigerian secondary-school students collaborating on laptops"
                    sx={{
                      width: "100%",
                      height: { xs: 360, sm: 440 },
                      objectFit: "cover",
                      objectPosition: "center 35%",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.48) 100%)",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      right: { xs: 16, sm: 28 },
                      top: { xs: 16, sm: 28 },
                      textAlign: "right",
                    }}
                  >
                    {[
                      { text: "Learn", color: "#fff" },
                      { text: "Build", color: "#fff" },
                      { text: "Grow", color: "#F7C62F" },
                    ].map((w, i) => (
                      <Typography
                        key={w.text}
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: 22, sm: 28 },
                          lineHeight: 1.22,
                          color: w.color,
                          fontStyle: "italic",
                          textShadow: "0 8px 26px rgba(3,38,74,0.6)",
                        }}
                      >
                        {w.text}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Reveal>
            </Box>
          </Stack>
        </SectionContainer>
      </Box>
    </section>
  );
}
