"use client";

import { Box, Typography } from "@mui/material";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { programmeTimelineNodes } from "@/data/sections";

export default function ProgrammeTimeline() {
  return (
    <section id="timeline">
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="PROGRAMME TIMELINE"
            title="PROGRAMME TIMELINE"
            subtitle="Key dates across the complete ABDSC journey."
            center
          />
        </Reveal>

        <Reveal>
          <Typography
            sx={{
              textAlign: "center",
              color: "#0B5CAD",
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.05em",
              mb: 8,
            }}
          >
            Key Dates
          </Typography>
        </Reveal>

        <Reveal>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 24,
                left: 24,
                right: 24,
                height: 2,
                background:
                  "linear-gradient(90deg, rgba(12,92,173,0.3), rgba(247,198,47,0.65), rgba(12,92,173,0.3))",
                borderRadius: 2,
                zIndex: 0,
              }}
            />
            <Box
              sx={{
                display: { xs: "none", md: "grid" },
                gridTemplateColumns: `repeat(${programmeTimelineNodes.length}, minmax(0, 1fr))`,
                position: "relative",
                zIndex: 1,
                gap: 1,
              }}
            >
              {programmeTimelineNodes.map((node, idx) => (
                <Box
                  key={node.label}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    px: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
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
                      fontSize: 14,
                      boxShadow: "0 10px 24px rgba(3,38,74,0.22)",
                      mb: 2.5,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </Box>
                  <Typography
                    sx={{
                      color: "#03264A",
                      fontWeight: 800,
                      fontSize: 15,
                      mb: 0.75,
                      lineHeight: 1.25,
                    }}
                  >
                    {node.label}
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(3, 38, 74, 0.7)",
                      fontSize: 12.5,
                      lineHeight: 1.5,
                    }}
                  >
                    {node.date}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                flexDirection: "column",
                position: "relative",
                pl: 6,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 16,
                  top: 8,
                  bottom: 8,
                  width: 2,
                  borderRadius: 2,
                  background:
                    "linear-gradient(180deg, rgba(12,92,173,0.45), rgba(247,198,47,0.75))",
                },
              }}
            >
              {programmeTimelineNodes.map((node, idx) => (
                <Box key={node.label} sx={{ position: "relative", mb: 5 }}>
                  <Box
                    sx={{
                      position: "absolute",
                      left: -42,
                      top: 0,
                      width: 32,
                      height: 32,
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
                      boxShadow: "0 6px 16px rgba(3,38,74,0.18)",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </Box>
                  <Typography
                    sx={{
                      color: "#03264A",
                      fontWeight: 800,
                      fontSize: 16,
                      mb: 0.5,
                    }}
                  >
                    {node.label}
                  </Typography>
                  <Typography
                    sx={{ color: "rgba(3,38,74,0.7)", fontSize: 14 }}
                  >
                    {node.date}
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
