"use client";

import { Box, Grid, Typography } from "@mui/material";
import { Map as MapIcon } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";
import { tracksCtaImage } from "@/data/images";

export default function TracksCTA() {
  return (
    <section id="register" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Box
          sx={{
            position: "relative",
            borderRadius: { xs: 3, md: 4 },
            overflow: "hidden",
            background:
              "linear-gradient(115deg, #03264A 0%, #062B55 55%, #05315E 100%)",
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
                  "linear-gradient(90deg, rgba(3,38,74,0.98) 0%, rgba(3,38,74,0.92) 28%, rgba(6,43,85,0.78) 55%, rgba(6,43,85,0.48) 100%)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(55% 55% at 90% 22%, rgba(18,184,232,0.18) 0%, transparent 62%), radial-gradient(45% 45% at 8% 92%, rgba(247,198,47,0.16) 0%, transparent 62%)",
              },
            }}
          >
            <Box
              component="img"
              src={tracksCtaImage}
              alt="Nigerian secondary-school student focused on learning digital skills"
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
              left: { md: "48%", lg: "52%", xl: "58%" },
              top: { md: 24, lg: 36 },
              bottom: { md: 24, lg: 36 },
              opacity: { xs: 0, md: 0.06, lg: 0.07 },
              color: "#fff",
              display: { xs: "none", md: "block" },
              zIndex: 1,
              pointerEvents: "none",
              "& svg": {
                width: "100%",
                height: "100%",
                maxWidth: { md: 180, lg: 220, xl: 260 },
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2,
              },
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 240 L40 220 L20 200 L55 178 L42 150 L75 162 L80 130 L100 145 L110 112 L130 125 L150 90 L142 60 L170 48 L180 25 L170 12 L150 22 L135 10 L125 28 L105 18 L88 30 L70 18 L55 36 L40 26 L28 44 L18 34 L14 56 L26 70 L12 82 L22 98 L8 110 L18 124 L6 138 L18 156 L6 170 L20 184 L10 204 L22 218 L14 240 Z" />
              <circle cx="85" cy="140" r="8" fill="rgba(247,198,47,0.2)" stroke="rgba(247,198,47,0.35)" />
              <circle cx="125" cy="108" r="6" fill="rgba(18,184,232,0.2)" stroke="rgba(18,184,232,0.35)" />
              <circle cx="60" cy="164" r="5" fill="rgba(11,92,173,0.25)" stroke="rgba(11,92,173,0.4)" />
            </svg>
          </Box>

          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              px: { xs: 4, sm: 6, md: 8, lg: 10 },
              py: { xs: 7, sm: 9, md: 11, lg: 12 },
            }}
          >
            <Grid
              container
              spacing={{ xs: 6, md: 8 }}
              alignItems="center"
              direction={{ xs: "column", md: "row" }}
            >
              <Grid item xs={12} md={7}>
                <Reveal>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.72)",
                      fontWeight: 800,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontSize: { xs: 11, md: 12.5 },
                      mb: 2.5,
                    }}
                  >
                    READY TO GET STARTED?
                  </Typography>
                </Reveal>

                <Reveal delay={0.08}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#fff",
                      fontSize: {
                        xs: "2rem",
                        sm: "2.6rem",
                        md: "3.2rem",
                      },
                      lineHeight: 1.08,
                      mb: 3,
                      maxWidth: 560,
                    }}
                  >
                    Your Skills. Your Future.
                  </Typography>
                </Reveal>

                <Reveal delay={0.16}>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.82)",
                      lineHeight: 1.8,
                      fontSize: { xs: 16, md: 17.5 },
                      maxWidth: 500,
                      mb: 5,
                    }}
                  >
                    Choose a track, start your learning journey and become
                    part of a new generation of digital innovators from
                    Anambra State.
                  </Typography>
                </Reveal>

                <Reveal delay={0.24}>
                  <PrimaryButton showArrow size="large" href="#register">
                    Register Your School
                  </PrimaryButton>
                </Reveal>
              </Grid>

              <Grid item xs={12} md={5}>
                <Reveal delay={0.18}>
                  <Box
                    sx={{
                      display: { xs: "block", md: "none" },
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: "0 24px 60px rgba(3, 38, 74, 0.55)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Box
                      component="img"
                      src={tracksCtaImage}
                      alt="Nigerian secondary-school student focused on learning digital skills"
                      sx={{
                        width: "100%",
                        height: { xs: 280, sm: 340 },
                        objectFit: "cover",
                        objectPosition: "center 30%",
                        display: "block",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.4) 100%)",
                      }}
                    />
                  </Box>
                </Reveal>

                <Reveal delay={0.2}>
                  <Box
                    sx={{
                      position: "relative",
                      display: { xs: "none", md: "block" },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        right: { md: 8, lg: 0, xl: -10 },
                        top: { md: -20, lg: -40 },
                        textAlign: "right",
                      }}
                    >
                      {[
                        { text: "Digital Skills", color: "#fff" },
                        { text: "Real Opportunities", color: "#fff" },
                        { text: "A Greater Anambra", color: "#F7C62F" },
                      ].map((item, i) => (
                        <Typography
                          key={item.text}
                          sx={{
                            fontWeight: 700,
                            fontSize: { md: 22, lg: 26, xl: 30 },
                            lineHeight: 1.22,
                            color: item.color,
                            fontStyle: "italic",
                            textShadow: "0 8px 26px rgba(3,38,74,0.55)",
                            mb: i === 2 ? 0 : 0.5,
                          }}
                        >
                          {item.text}
                        </Typography>
                      ))}
                      <Box
                        sx={{
                          mt: 2,
                          display: "flex",
                          justifyContent: "flex-end",
                        }}
                      >
                        <Box
                          sx={{
                            width: { md: 140, lg: 170 },
                            height: 6,
                            borderRadius: 3,
                            background:
                              "linear-gradient(90deg, transparent 0%, #F7C62F 40%, #F7C62F 100%)",
                            transform: "skewX(-8deg)",
                            opacity: 0.85,
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Reveal>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </SectionContainer>
    </section>
  );
}
