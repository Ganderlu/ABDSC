"use client";

import { Box, Grid, Typography } from "@mui/material";
import {
  Building2,
  Users,
  FileCheck2,
  GraduationCap,
  ClipboardList,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { howItWorksSteps } from "@/data/sections";

const stepIcons = [
  Building2,
  Users,
  FileCheck2,
  GraduationCap,
  ClipboardList,
  Sparkles,
];

export default function SixStepJourney() {
  return (
    <section id="journey" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <Box sx={{ textAlign: "center", mb: { xs: 6, md: 9 }, mx: "auto", maxWidth: 720 }}>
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
              THE PROCESS
            </Typography>
            <Typography
              sx={{
                fontWeight: 800,
                color: "#03264A",
                fontSize: {
                  xs: "2rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
                lineHeight: 1.15,
                mb: 2.5,
              }}
            >
              The{" "}
              <Box component="span" sx={{ color: "#0B5CAD" }}>
                6-Step
              </Box>{" "}
              Journey
            </Typography>
            <Typography
              sx={{
                color: "rgba(3, 38, 74, 0.72)",
                fontSize: { xs: "1rem", md: "1.1rem" },
                lineHeight: 1.75,
                mx: "auto",
                maxWidth: 620,
              }}
            >
              From registration to empowerment, we guide every step of the way.
            </Typography>
          </Box>
        </Reveal>

        <Box sx={{ position: "relative" }}>
          <Box
            sx={{
              display: { xs: "none", xl: "block" },
              position: "absolute",
              top: { xl: 72 },
              left: { xl: "7%" },
              right: { xl: "7%" },
              height: 2,
              background:
                "linear-gradient(90deg, rgba(247,198,47,0.75) 0%, rgba(12,92,173,0.38) 50%, rgba(247,198,47,0.75) 100%)",
              borderRadius: 2,
              zIndex: 0,
            }}
          />
          <Grid
            container
            spacing={{ xs: 0, sm: 2, md: 3 }}
            rowSpacing={{ xs: 0, sm: 3, md: 4 }}
            alignItems="stretch"
          >
            {howItWorksSteps.map((step, idx) => {
              const Icon = stepIcons[idx];
              return (
                <Grid
                  key={step.number}
                  item
                  xs={12}
                  sm={6}
                  md={6}
                  lg={4}
                  xl={2}
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    alignItems: "stretch",
                  }}
                >
                  <Reveal delay={0.05 * idx}>
                    <Box
                      sx={{
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 2, sm: 0 },
                        flexDirection: { xs: "row", sm: "column" },
                      }}
                    >
                      <Box
                        sx={{
                          borderRadius: "16px",
                          border: "1px solid rgba(3, 38, 74, 0.08)",
                          bgcolor: "#FFFFFF",
                          p: { xs: 2.5, sm: 3, md: 3.5 },
                          height: "100%",
                          width: "100%",
                          position: "relative",
                          boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                          transition:
                            "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow:
                              "0 18px 40px rgba(3, 38, 74, 0.12)",
                            borderColor: "rgba(247,198,47,0.35)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: { xs: 18, sm: -14 },
                            left: { xs: 18, sm: 24 },
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            bgcolor: "#F7C62F",
                            color: "#03264A",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 800,
                            fontSize: "0.95rem",
                            boxShadow: "0 4px 12px rgba(247, 198, 47, 0.4)",
                          }}
                        >
                          {step.number}
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 56,
                            height: 56,
                            borderRadius: "16px",
                            bgcolor: "rgba(6, 43, 85, 0.06)",
                            color: "#03264A",
                            mt: { xs: 0, sm: 2 },
                            mb: { xs: 0, sm: 3 },
                            ml: { xs: "56px", sm: 0 },
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={26} />
                        </Box>
                        <Box
                          sx={{
                            ml: { xs: 0, sm: 0 },
                            mt: { xs: 0, sm: 0 },
                            flex: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: 700,
                              color: "#03264A",
                              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.15rem" },
                              mb: 1,
                              lineHeight: 1.28,
                            }}
                          >
                            {step.title}
                          </Typography>
                          <Typography
                            sx={{
                              color: "rgba(3, 38, 74, 0.7)",
                              lineHeight: 1.7,
                              fontSize: "0.92rem",
                            }}
                          >
                            {step.description}
                          </Typography>
                        </Box>
                      </Box>

                      {idx !== howItWorksSteps.length - 1 && (
                        <Box
                          sx={{
                            display: { xs: "none", sm: "flex", xl: "none" },
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#0B5CAD",
                            my: { sm: 2 },
                            width: { sm: "100%" },
                            flexDirection: { sm: "row", md: "column" },
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              bgcolor: "rgba(11,92,173,0.08)",
                              color: "#0B5CAD",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transform: {
                                xs: "none",
                                sm: "rotate(90deg)",
                                md: "rotate(90deg)",
                                lg: idx % 2 === 1 ? "rotate(90deg)" : "none",
                                xl: "none",
                              },
                            }}
                          >
                            <ArrowRight size={16} />
                          </Box>
                        </Box>
                      )}

                      {idx !== howItWorksSteps.length - 1 && (
                        <Box
                          sx={{
                            display: { xs: "flex", sm: "none" },
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#0B5CAD",
                            alignSelf: "stretch",
                            flexShrink: 0,
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              bgcolor: "rgba(11,92,173,0.1)",
                              color: "#0B5CAD",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <ArrowRight size={16} />
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Reveal>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </SectionContainer>
    </section>
  );
}
