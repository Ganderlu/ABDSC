"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight, Handshake } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";

export default function PartnersHero() {
  return (
    <section id="partners-hero">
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
            background:
              "radial-gradient(62% 62% at 92% 12%, rgba(18,184,232,0.20) 0%, transparent 60%), radial-gradient(55% 55% at 8% 92%, rgba(247,198,47,0.18) 0%, transparent 62%)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            right: { md: 32, lg: 60, xl: 90 },
            top: { md: 36, lg: 72 },
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 0.5,
            zIndex: 1,
          }}
        >
          {[
            "Grow Together",
            "Innovate Together",
            "Empower Together",
          ].map((l, i) => (
            <Typography
              key={l}
              sx={{
                fontWeight: 700,
                fontSize: { md: 20, lg: 24 },
                lineHeight: 1.22,
                color: i === 1 ? "#F7C62F" : "#fff",
                fontStyle: "italic",
                letterSpacing: "0.01em",
                textShadow: "0 8px 26px rgba(3,38,74,0.55)",
              }}
            >
              {l}
            </Typography>
          ))}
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
                  PARTNERS &amp; SPONSORS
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
                  Partner With Us to
                  <br />
                  Shape <span className="accent">Anambra&apos;s</span> Digital
                  <br />
                  <span className="accent">Future.</span>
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
                  Join a growing coalition of schools, technology companies,
                  corporate sponsors and government bodies committed to
                  discovering, training and empowering the next generation of
                  digital talent in Anambra State.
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
                  Together we can build a sustainable talent pipeline that
                  transforms classrooms into launchpads for careers in the
                  digital economy.
                </Typography>
              </Reveal>

              <Reveal delay={0.24}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <PrimaryButton showArrow size="large" href="#become-a-partner">
                    Become a Partner
                  </PrimaryButton>
                  <SecondaryButton
                    transparent
                    size="large"
                    href="#partner-benefits"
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
                    Explore Benefits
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
                    position: "relative",
                    borderRadius: { xs: 3, md: 4 },
                    overflow: "hidden",
                    boxShadow: "0 30px 80px rgba(3, 38, 74, 0.55)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background:
                      "linear-gradient(145deg, rgba(247,198,47,0.12) 0%, rgba(18,184,232,0.08) 100%)",
                    p: { xs: 4, md: 6 },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 4,
                    }}
                  >
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        borderRadius: "16px",
                        background: "rgba(247,198,47,0.18)",
                        color: "#F7C62F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Handshake size={28} />
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          color: "#fff",
                          fontWeight: 800,
                          fontSize: 18,
                          lineHeight: 1.2,
                        }}
                      >
                        Our Partner Network
                      </Typography>
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.7)",
                          fontSize: 13,
                        }}
                      >
                        Growing every day
                      </Typography>
                    </Box>
                  </Box>

                  <Stack spacing={2}>
                    {[
                      { label: "Education & Institutions", value: "25+" },
                      { label: "Technology Partners", value: "18+" },
                      { label: "Corporate Sponsors", value: "12+" },
                      { label: "Government & CSR Bodies", value: "6+" },
                    ].map((stat, i) => (
                      <Box
                        key={stat.label}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          p: 2,
                          borderRadius: 2,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.85)",
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                        >
                          {stat.label}
                        </Typography>
                        <Typography
                          sx={{
                            color: i % 2 === 0 ? "#F7C62F" : "#12B8E8",
                            fontWeight: 800,
                            fontSize: 22,
                          }}
                        >
                          {stat.value}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Reveal>
            </Box>
          </Stack>
        </SectionContainer>
      </Box>
    </section>
  );
}
