"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import {
  Sparkles,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { commitmentBannerImage } from "@/data/images";

const commitments = [
  {
    icon: Sparkles,
    title: "Digital Skills",
    sub: "for the Future",
    delay: 0.14,
  },
  {
    icon: Lightbulb,
    title: "More Opportunities",
    sub: "for Young People",
    delay: 0.22,
  },
  {
    icon: TrendingUp,
    title: "A Stronger",
    sub: "Anambra State",
    delay: 0.3,
  },
];

export default function CommitmentBanner() {
  return (
    <section id="commitment">
      <Box
        sx={{
          position: "relative",
          background:
            "linear-gradient(115deg, #03264A 0%, #062B55 50%, #05315E 100%)",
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
                "linear-gradient(90deg, rgba(3,38,74,0.96) 0%, rgba(3,38,74,0.88) 40%, rgba(6,43,85,0.72) 70%, rgba(6,43,85,0.5) 100%)",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(55% 55% at 88% 18%, rgba(18,184,232,0.18) 0%, transparent 62%), radial-gradient(45% 45% at 10% 92%, rgba(247,198,47,0.14) 0%, transparent 62%)",
            },
          }}
        >
          <Box
            component="img"
            src={commitmentBannerImage}
            alt="Students building the future of Anambra"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </Box>

        <Box
          sx={{
            position: "absolute",
            left: { md: 24, lg: 44, xl: 80 },
            top: { md: 24, lg: 40 },
            opacity: 0.06,
            display: { xs: "none", lg: "block" },
            zIndex: 0,
            "& svg": {
              width: 200,
              height: 180,
              fill: "none",
              stroke: "#F7C62F",
              strokeWidth: 1.5,
            },
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 170 L55 140 L30 120 L60 95 L45 60 L80 80 L100 45 L120 78 L155 58 L140 95 L170 115 L145 140 L160 175 Z" />
            <circle cx="100" cy="110" r="18" />
            <path d="M90 110 L98 118 L112 102" />
          </svg>
        </Box>

        <SectionContainer
          sx={{
            py: { xs: 10, md: 14, lg: 16 },
            position: "relative",
            zIndex: 2,
          }}
        >
          <Grid container spacing={{ xs: 8, md: 10 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Reveal>
                <Typography
                  sx={{
                    display: "inline-block",
                    bgcolor: "rgba(247, 198, 47, 0.16)",
                    color: "#F7C62F",
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    px: 2.5,
                    py: 0.75,
                    borderRadius: "10px",
                    mb: 3,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                  }}
                >
                  Our Commitment
                </Typography>
              </Reveal>

              <Reveal delay={0.08}>
                <Typography
                  sx={{
                    fontWeight: 800,
                    color: "#fff",
                    fontSize: {
                      xs: "2.2rem",
                      sm: "2.8rem",
                      md: "3.4rem",
                    },
                    lineHeight: 1.1,
                    mb: 3,
                    "& .accent": { color: "#F7C62F" },
                    "&::after": {
                      content: '""',
                      display: "block",
                      mt: 2.5,
                      width: 64,
                      height: 3,
                      borderRadius: 2,
                      background:
                        "linear-gradient(90deg, #F7C62F 0%, #E0B020 100%)",
                    },
                  }}
                >
                  Investing in <span className="accent">People.</span>
                  <br />
                  Building the <span className="accent">Future.</span>
                </Typography>
              </Reveal>

              <Reveal delay={0.16}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    lineHeight: 1.8,
                    fontSize: { xs: 16, md: 17.5 },
                    maxWidth: 560,
                  }}
                >
                  Through ABDSC, we are creating a pathway from classroom
                  learning to real-world opportunities, ensuring that every
                  selected student has the chance to grow, compete and succeed
                  in the digital economy.
                </Typography>
              </Reveal>
            </Grid>

            <Grid item xs={12} md={5}>
              <Stack spacing={{ xs: 2.5, sm: 3 }}>
                {commitments.map((c) => (
                  <Reveal key={c.title} delay={c.delay}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2.5,
                        p: { xs: 2.5, sm: 3, md: 3.25 },
                        borderRadius: 4,
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        backdropFilter: "blur(6px)",
                        transition:
                          "transform 0.35s ease, border-color 0.35s ease, background 0.35s ease",
                        "&:hover": {
                          transform: "translateX(4px)",
                          borderColor: "rgba(247,198,47,0.25)",
                          background: "rgba(255,255,255,0.06)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: "14px",
                          background: "rgba(247,198,47,0.16)",
                          color: "#F7C62F",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <c.icon size={22} strokeWidth={2.2} />
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            color: "#fff",
                            fontWeight: 800,
                            fontSize: 16,
                            lineHeight: 1.2,
                          }}
                        >
                          {c.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.68)",
                            fontSize: 13.5,
                            fontWeight: 500,
                          }}
                        >
                          {c.sub}
                        </Typography>
                      </Box>
                    </Box>
                  </Reveal>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </SectionContainer>
      </Box>
    </section>
  );
}
