"use client";

import { Box, Card, Stack, Typography } from "@mui/material";
import { Check, Lightbulb } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import { challengeStudentImage } from "@/data/images";

const qualificationItems = [
  "Minimum 70% overall score",
  "At least 60% in the final examination",
  "Complete capstone project",
  "Meet attendance requirement",
  "Demonstrate practical competence",
];

const whatStudentsReceive = [
  "Digital certification",
  "Mentorship & guidance",
  "Advanced training",
  "Project opportunities",
  "Entrepreneurship support",
  "Internship & career pathways",
];

export default function Challenge() {
  return (
    <section id="challenge">
      <SectionContainer>
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={{ xs: 4, md: 5, lg: 7 }}
          alignItems="stretch"
        >
          <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
            <Reveal>
              <Box
                sx={{
                  position: "relative",
                  height: { xs: 320, md: 420, lg: "100%" },
                  minHeight: { lg: 460 },
                  borderRadius: { xs: 4, md: 5 },
                  overflow: "hidden",
                  boxShadow: "0 22px 60px rgba(3, 38, 74, 0.22)",
                }}
              >
                <Box
                  component="img"
                  src={challengeStudentImage}
                  alt="Nigerian secondary-school student working on projects"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(3,38,74,0.2) 0%, rgba(3,38,74,0.0) 40%, rgba(3,38,74,0.5) 100%)",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: { xs: 20, md: 32 },
                    top: { xs: 24, md: 40 },
                    color: "#fff",
                  }}
                >
                  <Typography
                    sx={{
                      fontStyle: "italic",
                      fontWeight: 800,
                      fontSize: { xs: 28, md: 34 },
                      lineHeight: 1.15,
                      color: "#F7C62F",
                    }}
                  >
                    Ideas
                  </Typography>
                  <Typography
                    sx={{
                      fontStyle: "italic",
                      fontWeight: 800,
                      fontSize: { xs: 28, md: 34 },
                      lineHeight: 1.15,
                    }}
                  >
                    Skills
                  </Typography>
                  <Typography
                    sx={{
                      fontStyle: "italic",
                      fontWeight: 800,
                      fontSize: { xs: 28, md: 34 },
                      lineHeight: 1.15,
                    }}
                  >
                    Impact
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          </Box>

          <Box sx={{ flex: 1.25, minWidth: 0 }}>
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
                THE CHALLENGE
              </Typography>
            </Reveal>

            <Reveal delay={0.06}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: { xs: "2rem", md: "2.6rem", lg: "2.8rem" },
                  lineHeight: 1.15,
                  mb: 2.5,
                  "& .accent": {
                    color: "#F7C62F",
                  },
                }}
              >
                <span className="accent">Knowledge.</span> Projects. Real Impact.
              </Typography>
            </Reveal>

            <Reveal delay={0.12}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  fontSize: { xs: 15.5, md: 16.5 },
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                After training, students demonstrate their knowledge through
                practical assessments, projects and a final examination. Only
                those who meet the required score and criteria are selected for
                empowerment.
              </Typography>
            </Reveal>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
                gap: 3,
              }}
            >
              <Reveal delay={0.18}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    border: "1px solid rgba(3, 38, 74, 0.08)",
                    p: 4,
                    boxShadow: "0 2px 14px rgba(3, 38, 74, 0.04)",
                    background: "#fff",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#0B5CAD",
                      mb: 2,
                    }}
                  >
                    Qualification Criteria
                  </Typography>
                  <Stack spacing={1.75}>
                    {qualificationItems.map((item) => (
                      <Box
                        key={item}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            background: "rgba(12, 92, 173, 0.12)",
                            color: "#0B5CAD",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mt: 0.1,
                            flexShrink: 0,
                          }}
                        >
                          <Check size={14} strokeWidth={3} />
                        </Box>
                        <Typography
                          sx={{
                            color: "rgba(3, 38, 74, 0.82)",
                            fontSize: 14,
                            lineHeight: 1.55,
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Card>
              </Reveal>

              <Reveal delay={0.24}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    border: "1px solid rgba(3, 38, 74, 0.08)",
                    p: 4,
                    background:
                      "linear-gradient(155deg, #03264A 0%, #062B55 60%, #072E5E 100%)",
                    boxShadow: "0 12px 34px rgba(3, 38, 74, 0.25)",
                    color: "#fff",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      right: -30,
                      top: -30,
                      width: 160,
                      height: 160,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(closest-side, rgba(247,198,47,0.22), transparent 70%)",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#F7C62F",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Lightbulb size={16} /> What Qualifying Students Receive
                  </Typography>
                  <Stack spacing={1.75}>
                    {whatStudentsReceive.map((item) => (
                      <Box
                        key={item}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            background: "rgba(247,198,47,0.18)",
                            color: "#F7C62F",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mt: 0.1,
                            flexShrink: 0,
                          }}
                        >
                          <Check size={14} strokeWidth={3} />
                        </Box>
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.88)",
                            fontSize: 14,
                            lineHeight: 1.55,
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Card>
              </Reveal>
            </Box>
          </Box>
        </Stack>
      </SectionContainer>
    </section>
  );
}
