"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";
import { careerTracks } from "@/data/tracks";

export default function DigitalTracks() {
  return (
    <section
      id="digital-tracks"
      style={{
        background:
          "linear-gradient(160deg, #03264A 0%, #062B55 45%, #072E5E 100%)",
      }}
    >
      <SectionContainer>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          sx={{ mb: { xs: 6, md: 8 } }}
        >
          <Box sx={{ maxWidth: 680 }}>
            <Reveal>
              <Typography
                sx={{
                  display: "inline-block",
                  px: 2.5,
                  py: 0.75,
                  borderRadius: "10px",
                  bgcolor: "rgba(247,198,47,0.15)",
                  color: "#F7C62F",
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  fontSize: 12,
                  textTransform: "uppercase",
                  mb: 2.5,
                }}
              >
                DIGITAL CAREER TRACKS
              </Typography>
            </Reveal>
            <Reveal delay={0.08}>
              <Typography
                sx={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "2.75rem", lg: "3.2rem" },
                  lineHeight: 1.12,
                  mb: 2,
                }}
              >
                Find Your Path.
                <br />
                <span style={{ color: "#F7C62F" }}>Build Your Future.</span>
              </Typography>
            </Reveal>
            <Reveal delay={0.16}>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.82)",
                  fontSize: { xs: 15.5, md: 17 },
                  lineHeight: 1.75,
                }}
              >
                Students choose from multiple digital career tracks based on
                their interests and strengths.
              </Typography>
            </Reveal>
          </Box>
          <Reveal delay={0.1}>
            <PrimaryButton
              showArrow
              href="#digital-academy"
              sx={{ px: 3, py: 1.5, fontSize: 14, borderRadius: 14 }}
            >
              Explore All Tracks
            </PrimaryButton>
          </Reveal>
        </Stack>

        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {careerTracks.map((track, idx) => {
            const Icon = track.icon;
            return (
              <Grid
                key={track.title}
                item
                xs={12}
                sm={6}
                lg={3}
              >
                <Reveal delay={0.04 * idx}>
                  <Box
                    sx={{
                      position: "relative",
                      p: { xs: 3, md: 3.5 },
                      borderRadius: "16px",
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                      border: "1px solid rgba(255,255,255,0.10)",
                      backdropFilter: "blur(8px)",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        borderColor: "rgba(247,198,47,0.4)",
                        boxShadow:
                          "0 20px 50px rgba(3, 38, 74, 0.45)",
                      },
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2.5,
                      height: "100%",
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: "#fff",
                        background: `linear-gradient(135deg, ${track.accent}33 0%, ${track.accent}11 100%)`,
                        border: `1px solid ${track.accent}4D`,
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                    <Box
                      sx={{
                        flexGrow: 1,
                        minWidth: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography
                          sx={{
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: { xs: 16, md: 17 },
                            mb: 0.75,
                          }}
                        >
                          {track.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.72)",
                            fontSize: 13.5,
                            lineHeight: 1.55,
                          }}
                        >
                          {track.subtitle}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          bgcolor: "rgba(247,198,47,0.14)",
                          color: "#F7C62F",
                          transition: "all 0.25s ease",
                          ".MuiBox-root:hover &": {
                            background: "#F7C62F",
                            color: "#03264A",
                            transform: "translateX(2px)",
                          },
                        }}
                      >
                        <ChevronRight size={16} />
                      </Box>
                    </Box>
                  </Box>
                </Reveal>
              </Grid>
            );
          })}
        </Grid>
      </SectionContainer>
    </section>
  );
}
