"use client";

import { Box, Stack, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { roadmapMonths } from "@/data/sections";

export default function Roadmap() {
  return (
    <section id="roadmap" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          spacing={3}
          sx={{ mb: { xs: 8, md: 10 } }}
        >
          <Box sx={{ maxWidth: 620 }}>
            <Reveal>
              <Typography
                sx={{
                  display: "inline-block",
                  px: 2.5,
                  py: 0.75,
                  borderRadius: "10px",
                  bgcolor: "rgba(247,198,47,0.14)",
                  color: "#C99A10",
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  fontSize: 12,
                  textTransform: "uppercase",
                  mb: 2.5,
                }}
              >
                THE 6–7 MONTH DIGITAL ACADEMY
              </Typography>
            </Reveal>
            <Reveal delay={0.06}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: { xs: "2rem", md: "2.75rem", lg: "3rem" },
                  lineHeight: 1.12,
                  mb: 2,
                }}
              >
                THE 6–7 MONTH
                <br />
                DIGITAL ACADEMY
              </Typography>
            </Reveal>
            <Reveal delay={0.12}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  fontSize: { xs: 15.5, md: 17 },
                  lineHeight: 1.75,
                  mb: 3,
                }}
              >
                A structured learning journey designed for real-world skills and
                impact.
              </Typography>
            </Reveal>
            <Reveal delay={0.18}>
              <Box
                component="a"
                href="/digital-tracks"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.25,
                  px: 3,
                  py: 1.6,
                  borderRadius: "14px",
                  background: "#03264A",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    background: "#062B55",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                View Full Curriculum
                <ArrowRight size={17} />
              </Box>
            </Reveal>
          </Box>
        </Stack>

        <Reveal>
          <Box sx={{ position: "relative", overflow: "hidden" }}>
            <Box
              sx={{
                display: { xs: "none", md: "grid" },
                gridTemplateColumns: `repeat(${roadmapMonths.length}, minmax(0, 1fr))`,
                position: "relative",
                pt: 3,
                pb: 3,
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 46,
                  left: 28,
                  right: 28,
                  height: 2,
                  background:
                    "linear-gradient(90deg, rgba(12,92,173,0.5) 0%, rgba(247,198,47,0.65) 100%)",
                  borderRadius: 2,
                  zIndex: 0,
                }}
              />
              {roadmapMonths.map((m, idx) => (
                <Box
                  key={m.month}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    zIndex: 1,
                    px: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background:
                        idx % 2 === 0
                          ? "linear-gradient(135deg,#0B5CAD,#12B8E8)"
                          : "linear-gradient(135deg,#F7C62F,#E0B020)",
                      color: "#fff",
                      boxShadow: "0 8px 20px rgba(3,38,74,0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: 13,
                      mb: 2,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#03264A",
                      fontSize: 13.5,
                      mb: 0.5,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {m.month}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: "#062B55",
                      fontSize: 15,
                      mb: 0.75,
                      textAlign: "center",
                    }}
                  >
                    {m.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(3, 38, 74, 0.68)",
                      fontSize: 12.5,
                      textAlign: "center",
                      lineHeight: 1.55,
                    }}
                  >
                    {m.desc}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                flexDirection: "column",
                position: "relative",
                pl: 5,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 14,
                  top: 10,
                  bottom: 10,
                  width: 2,
                  borderRadius: 2,
                  background:
                    "linear-gradient(180deg, rgba(12,92,173,0.45), rgba(247,198,47,0.65))",
                },
              }}
            >
              {roadmapMonths.map((m, idx) => (
                <Box key={m.month} sx={{ position: "relative", mb: 5 }}>
                  <Box
                    sx={{
                      position: "absolute",
                      left: -34,
                      top: 2,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background:
                        idx % 2 === 0
                          ? "linear-gradient(135deg,#0B5CAD,#12B8E8)"
                          : "linear-gradient(135deg,#F7C62F,#E0B020)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: 12,
                      boxShadow: "0 6px 14px rgba(3,38,74,0.18)",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#C99A10",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      mb: 0.5,
                    }}
                  >
                    {m.month}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#03264A",
                      fontWeight: 700,
                      fontSize: 16,
                      mb: 0.5,
                    }}
                  >
                    {m.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(3, 38, 74, 0.7)",
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    {m.desc}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
