"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight, Map } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";
import { registerCtaImage } from "@/data/images";

export default function SchoolPotentialCTA() {
  return (
    <section style={{ background: "#F4F8FC" }}>
      <SectionContainer sx={{ pt: 0, pb: { xs: 10, md: 14 } }}>
        <Reveal>
          <Box
            sx={{
              position: "relative",
              borderRadius: { xs: 3, md: 4.5 },
              overflow: "hidden",
              background:
                "linear-gradient(110deg, #03264A 0%, #062B55 50%, #073368 100%)",
              isolation: "isolate",
              boxShadow: "0 20px 60px rgba(3,38,74,0.35)",
            }}
          >
            {/* Background decorations */}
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
                    "radial-gradient(40% 45% at 92% 15%, rgba(18,184,232,0.18) 0%, transparent 62%), radial-gradient(30% 40% at 5% 95%, rgba(247,198,47,0.14) 0%, transparent 62%)",
                },
              }}
            />

            {/* Anambra Map Outline Watermark */}
            <Box
              sx={{
                position: "absolute",
                right: { xs: 16, md: 40, lg: 60 },
                top: { xs: "auto", md: "50%" },
                bottom: { xs: 16, md: "auto" },
                transform: { xs: "none", md: "translateY(-50%)" },
                zIndex: 0,
                color: "rgba(255,255,255,0.10)",
                display: { xs: "none", md: "block" },
              }}
            >
              <Map size={160} strokeWidth={1.2} />
            </Box>

            {/* Decorative text watermark */}
            <Box
              sx={{
                position: "absolute",
                right: { md: 40, lg: 60, xl: 80 },
                bottom: { md: 32, lg: 50 },
                zIndex: 1,
                display: { xs: "none", lg: "block" },
                textAlign: "right",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1.3,
                  color: "rgba(255,255,255,0.85)",
                  fontStyle: "italic",
                }}
              >
                Digital Skills
              </Typography>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1.3,
                  color: "rgba(255,255,255,0.85)",
                  fontStyle: "italic",
                }}
              >
                Real Opportunities
              </Typography>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1.3,
                  color: "#F7C62F",
                  fontStyle: "italic",
                  "&::after": {
                    content: '""',
                    display: "block",
                    width: "100%",
                    height: 3,
                    bgcolor: "#F7C62F",
                    borderRadius: 2,
                    mt: 0.5,
                    transform: "skewX(-8deg)",
                  },
                }}
              >
                Anambra
              </Typography>
            </Box>

            {/* Content layout */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", lg: "row" },
                alignItems: { xs: "stretch", lg: "center" },
                position: "relative",
                zIndex: 2,
              }}
            >
              {/* Left: Student image */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "100%", lg: 320, xl: 380 },
                  flexShrink: 0,
                  minHeight: { xs: 260, lg: 280 },
                }}
              >
                <Box
                  component="img"
                  src={registerCtaImage}
                  alt="Nigerian secondary-school student using laptop"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    position: "absolute",
                    inset: 0,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: {
                      xs:
                        "linear-gradient(180deg, rgba(3,38,74,0.15) 0%, rgba(3,38,74,0.55) 100%)",
                      lg:
                        "linear-gradient(90deg, rgba(3,38,74,0) 60%, rgba(3,38,74,0.35) 85%, rgba(3,38,74,0.6) 100%)",
                    },
                  }}
                />
              </Box>

              {/* Center: Text content */}
              <Box sx={{ flex: 1, p: { xs: 4, md: 6, lg: 7 } }}>
                <Reveal>
                  <Typography
                    sx={{
                      color: "#12B8E8",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontWeight: 800,
                      fontSize: { xs: 11, md: 12.5 },
                      mb: 1.5,
                    }}
                  >
                    LET&apos;S BUILD A BRIGHTER FUTURE
                  </Typography>
                </Reveal>

                <Reveal delay={0.08}>
                  <Typography
                    sx={{
                      fontSize: {
                        xs: "1.8rem",
                        sm: "2.2rem",
                        md: "2.5rem",
                        lg: "2.8rem",
                      },
                      lineHeight: 1.12,
                      fontWeight: 800,
                      color: "#fff",
                      mb: 2,
                      "& .accent": { color: "#F7C62F" },
                    }}
                  >
                    Your School. <span className="accent">Their Potential.</span>
                  </Typography>
                </Reveal>

                <Reveal delay={0.16}>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.78)",
                      fontSize: { xs: 15, md: 16.5 },
                      lineHeight: 1.7,
                      maxWidth: 520,
                      mb: 4,
                    }}
                  >
                    Join the ABDSC movement and give your students the skills,
                    mentorship and opportunities they need to succeed.
                  </Typography>
                </Reveal>

                <Reveal delay={0.24}>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <PrimaryButton
                      showArrow
                      size="large"
                      href="#registration-form"
                      sx={{
                        py: 1.8,
                        px: 4.5,
                        fontSize: 16,
                        fontWeight: 800,
                      }}
                    >
                      Register Your School
                    </PrimaryButton>
                  </Stack>
                </Reveal>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
