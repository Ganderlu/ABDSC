"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import {
  Target,
  Eye,
  Star,
  CheckCircle2,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";

const coreValues = [
  "Excellence",
  "Integrity",
  "Inclusivity",
  "Innovation",
  "Impact",
];

export default function MissionVisionValues() {
  return (
    <section id="mission-vision-values" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Grid container spacing={{ xs: 8, md: 10 }} alignItems="flex-start">
          <Grid item xs={12} md={5}>
            <Reveal>
              <SectionTitle
                eyebrow="Our Mission, Vision & Values"
                title={
                  <>
                    Building Digital Talent
                    <br />
                    for a{" "}
                    <span style={{ color: "#F7C62F" }}>Brighter Anambra</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.75)",
                  lineHeight: 1.8,
                  fontSize: { xs: 15.5, md: 17 },
                  maxWidth: 540,
                }}
              >
                We are committed to creating opportunities for secondary school
                students to gain relevant digital skills, practical experience
                and real-world exposure — preparing them for the future of work
                and entrepreneurship.
              </Typography>
            </Reveal>
          </Grid>

          <Grid item xs={12} md={7}>
            <Grid
              container
              spacing={{ xs: 3, sm: 4, md: 4 }}
              columns={{ xs: 1, sm: 2, md: 3 }}
            >
              {[
                {
                  icon: Target,
                  title: "Our Mission",
                  desc: "To discover, train, certify and empower exceptional digital talents from secondary schools across Anambra State.",
                  delay: 0.08,
                },
                {
                  icon: Eye,
                  title: "Our Vision",
                  desc: "A future where every Anambra student has access to world-class digital skills and opportunities.",
                  delay: 0.16,
                },
                {
                  icon: Star,
                  title: "Our Values",
                  isValues: true,
                  delay: 0.24,
                },
              ].map((card) => (
                <Grid
                  item
                  xs={1}
                  sm={card.isValues ? 2 : 1}
                  md={1}
                  key={card.title}
                >
                  <Reveal delay={card.delay}>
                    <Box
                      sx={{
                        height: "100%",
                        bgcolor: "#fff",
                        borderRadius: 4,
                        p: { xs: 3.5, md: 4 },
                        border: "1px solid rgba(3, 38, 74, 0.08)",
                        boxShadow: "0 10px 40px rgba(3, 38, 74, 0.06)",
                        transition:
                          "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                        "&:hover": {
                          transform: "translateY(-6px)",
                          boxShadow: "0 22px 60px rgba(3, 38, 74, 0.12)",
                          borderColor: "rgba(11, 92, 173, 0.18)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: "16px",
                          background:
                            "linear-gradient(135deg, rgba(11,92,173,0.12) 0%, rgba(18,184,232,0.14) 100%)",
                          color: "#0B5CAD",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        <card.icon size={26} strokeWidth={2.2} />
                      </Box>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: 20,
                          color: "#03264A",
                          mb: 2,
                        }}
                      >
                        {card.title}
                      </Typography>
                      {card.isValues ? (
                        <Stack spacing={1.25}>
                          {coreValues.map((v) => (
                            <Box
                              key={v}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.25,
                              }}
                            >
                              <Box
                                sx={{
                                  width: 20,
                                  height: 20,
                                  borderRadius: "50%",
                                  bgcolor: "rgba(11, 92, 173, 0.12)",
                                  color: "#0B5CAD",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                }}
                              >
                                <CheckCircle2 size={13} strokeWidth={2.8} />
                              </Box>
                              <Typography
                                sx={{
                                  color: "rgba(3, 38, 74, 0.82)",
                                  fontSize: 14.5,
                                  fontWeight: 500,
                                }}
                              >
                                {v}
                              </Typography>
                            </Box>
                          ))}
                        </Stack>
                      ) : (
                        <Typography
                          sx={{
                            color: "rgba(3, 38, 74, 0.72)",
                            fontSize: 14.5,
                            lineHeight: 1.75,
                          }}
                        >
                          {card.desc}
                        </Typography>
                      )}
                    </Box>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </SectionContainer>
    </section>
  );
}
