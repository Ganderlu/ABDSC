"use client";

import { Box, Grid, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { careerTracks } from "@/data/tracks";

export default function DigitalAcademy() {
  return (
    <section id="digital-academy">
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="DIGITAL SKILLS ACADEMY"
            title="DIGITAL SKILLS ACADEMY"
            subtitle="A structured learning pathway across digital career tracks, built for real-world impact."
          />
        </Reveal>

        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {careerTracks.map((track, idx) => {
            const Icon = track.icon;
            return (
              <Grid key={track.title} item xs={12} sm={6} lg={3}>
                <Reveal delay={0.04 * idx}>
                  <Box
                    sx={{
                      p: { xs: 2.75, md: 3 },
                      borderRadius: "16px",
                      background: "#fff",
                      border: "1px solid rgba(3, 38, 74, 0.08)",
                      boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      gap: 2.25,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: `${track.accent}55`,
                        boxShadow: "0 16px 34px rgba(3, 38, 74, 0.10)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: `linear-gradient(135deg, ${track.accent}22 0%, ${track.accent}0A 100%)`,
                        color: "#03264A",
                      }}
                    >
                      <Icon size={20} />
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
                            fontWeight: 700,
                            color: "#03264A",
                            fontSize: 15,
                            mb: 0.4,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {track.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: "rgba(3, 38, 74, 0.62)",
                            fontSize: 12.5,
                            lineHeight: 1.5,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {track.subtitle}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          bgcolor: "rgba(6, 43, 85, 0.06)",
                          color: "#03264A",
                        }}
                      >
                        <ChevronRight size={15} />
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
