"use client";

import { Box, Stack, Typography } from "@mui/material";
import {
  GraduationCap,
  Sparkles,
  Award,
  TrendingUp,
  Crown,
  ArrowRight,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { talentPipelineStages } from "@/data/sections";

const icons = [GraduationCap, Sparkles, Award, TrendingUp, Crown];

export default function TalentPipeline() {
  return (
    <section
      id="pipeline"
      style={{
        background:
          "linear-gradient(160deg, #03264A 0%, #062B55 55%, #072E5E 100%)",
      }}
    >
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="FROM STUDENT TO DIGITAL TALENT"
            title={
              <>
                FROM STUDENT TO DIGITAL TALENT
                <br />
                <span style={{ color: "#F7C62F" }}>
                  A clear path from potential to opportunity.
                </span>
              </>
            }
            sx={{
              color: "#fff",
              "& .MuiTypography-overline": {
                color: "#F7C62F",
                background: "rgba(247,198,47,0.15)",
              },
              "& .MuiTypography-h2": { color: "#fff" },
              "& .MuiTypography-h2 .accent": { color: "#F7C62F" },
              "& .MuiTypography-body1": { color: "rgba(255,255,255,0.75)" },
            }}
          />
        </Reveal>

        <Reveal>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 40,
                left: 40,
                right: 40,
                height: 2,
                background:
                  "linear-gradient(90deg, rgba(18,184,232,0.6), rgba(247,198,47,0.65), rgba(122,92,255,0.55), rgba(11,92,173,0.7))",
                borderRadius: 2,
                zIndex: 0,
              }}
            />
            <Box
              sx={{
                display: { xs: "none", md: "grid" },
                gridTemplateColumns: `repeat(${talentPipelineStages.length}, minmax(0, 1fr))`,
                gap: 2,
                position: "relative",
                zIndex: 1,
              }}
            >
              {talentPipelineStages.map((stage, idx) => {
                const Icon = icons[idx];
                return (
                  <Box
                    key={stage.title}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: "22px",
                        background: `linear-gradient(135deg, ${stage.accent}30 0%, ${stage.accent}10 100%)`,
                        border: `1px solid ${stage.accent}66`,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2.5,
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <Icon size={28} strokeWidth={2.25} />
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#fff",
                        fontSize: 17,
                        mb: 0.5,
                      }}
                    >
                      {stage.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(255,255,255,0.72)",
                        fontSize: 13,
                        lineHeight: 1.5,
                      }}
                    >
                      ({stage.sub})
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                flexDirection: "column",
                gap: 4,
                position: "relative",
                pl: 6,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 22,
                  top: 10,
                  bottom: 10,
                  width: 2,
                  borderRadius: 2,
                  background:
                    "linear-gradient(180deg, rgba(18,184,232,0.55), rgba(247,198,47,0.7), rgba(11,92,173,0.7))",
                },
              }}
            >
              {talentPipelineStages.map((stage, idx) => {
                const Icon = icons[idx];
                return (
                  <Box key={stage.title} sx={{ position: "relative" }}>
                    <Box
                      sx={{
                        position: "absolute",
                        left: -52,
                        top: 0,
                        width: 44,
                        height: 44,
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        background: `linear-gradient(135deg, ${stage.accent}55 0%, ${stage.accent}22 100%)`,
                        border: `1px solid ${stage.accent}80`,
                      }}
                    >
                      <Icon size={20} />
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#fff",
                        fontSize: 18,
                        mb: 0.4,
                      }}
                    >
                      {stage.title}
                    </Typography>
                    <Typography
                      sx={{ color: "rgba(255,255,255,0.72)", fontSize: 14 }}
                    >
                      ({stage.sub})
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
