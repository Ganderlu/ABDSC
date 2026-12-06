"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight, Map } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";
import { howItWorksHeroImage } from "@/data/images";

export default function HowItWorksHero() {
  return (
    <section id="how-hero">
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
                "linear-gradient(90deg, #03264A 0%, rgba(3,38,74,0.9) 32%, rgba(3,38,74,0.62) 58%, rgba(3,38,74,0.24) 100%)",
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
            src={howItWorksHeroImage}
            alt="Nigerian secondary-school students using laptops"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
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
            alignItems: "flex-start",
            gap: 1.25,
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: 54,
              height: 54,
              borderRadius: "50%",
              border: "1.5px solid rgba(247,198,47,0.55)",
              bgcolor: "rgba(3,38,74,0.35)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F7C62F",
            }}
          >
            <Map size={24} strokeWidth={2} />
          </Box>
          <Box lineHeight={1.2}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: { md: 20, lg: 24 },
                color: "#F7C62F",
                fontStyle: "italic",
                textShadow: "0 8px 26px rgba(3,38,74,0.55)",
              }}
            >
              A Brighter
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: { md: 20, lg: 24 },
                color: "#fff",
                fontStyle: "italic",
                letterSpacing: "0.01em",
                textShadow: "0 8px 26px rgba(3,38,74,0.55)",
              }}
            >
              Digital Future
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: { md: 20, lg: 24 },
                color: "#fff",
                fontStyle: "italic",
                textShadow: "0 8px 26px rgba(3,38,74,0.55)",
              }}
            >
              for Anambra
            </Typography>
          </Box>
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
                  HOW IT WORKS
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
                  A Simple 6-Step
                  <br />
                  Journey to{" "}
                  <span className="accent">Digital Excellence.</span>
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
                  The ABDSC programme follows a clear and structured process
                  designed to identify, train, certify and empower exceptional
                  digital talents from secondary schools across Anambra State.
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
                  From registration to long-term empowerment, we guide every
                  student through a proven pathway that turns raw potential
                  into certified digital expertise.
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
                    href="#journey"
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
                    Explore the Programme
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
                    src={howItWorksHeroImage}
                    alt="Nigerian secondary-school students using laptops"
                    sx={{
                      width: "100%",
                      height: { xs: 360, sm: 440 },
                      objectFit: "cover",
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
                      left: { xs: 16, sm: 28 },
                      top: { xs: 16, sm: 28 },
                      right: { xs: 16, sm: 28 },
                      textAlign: "right",
                    }}
                  >
                    {["Learn", "Build", "Grow"].map((w, i) => (
                      <Typography
                        key={w}
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: 22, sm: 28 },
                          lineHeight: 1.22,
                          color: i === 2 ? "#F7C62F" : "#fff",
                          fontStyle: "italic",
                          textShadow: "0 8px 26px rgba(3,38,74,0.6)",
                        }}
                      >
                        {w}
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
