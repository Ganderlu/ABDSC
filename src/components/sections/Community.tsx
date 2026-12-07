"use client";

import {
  Box,
  Card,
  Stack,
  Typography,
  LinearProgress,
  Chip,
} from "@mui/material";
import {
  Users,
  BookOpen,
  Award,
  MessageSquare,
  Rocket,
  GraduationCap,
  PlayCircle,
  Trophy,
  ArrowRight,
  Check,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";

export default function Community() {
  return (
    <section id="community">
      <SectionContainer>
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={{ xs: 7, md: 9 }}
          alignItems="center"
        >
          <Box flex={1} sx={{ minWidth: 0 }}>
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
                Anambra Digital Student Community
              </Typography>
            </Reveal>
            <Reveal delay={0.06}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: { xs: "2rem", md: "2.75rem", lg: "3rem" },
                  lineHeight: 1.15,
                  mb: 2,
                }}
              >
                Anambra Digital Student
                <br />
                Community
              </Typography>
            </Reveal>
            <Reveal delay={0.1}>
              <Typography
                sx={{
                  color: "#0B5CAD",
                  fontSize: 14.5,
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  mb: 2.5,
                }}
              >
                Learn. Connect. Build. Grow.
              </Typography>
            </Reveal>
            <Reveal delay={0.14}>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  fontSize: { xs: 15.5, md: 16.5 },
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                A dedicated online platform where students can access resources,
                join challenges, connect with mentors and track their progress.
              </Typography>
            </Reveal>

            <Reveal delay={0.2}>
              <Stack spacing={2.25} sx={{ mb: 5 }}>
                {[
                  { icon: BookOpen, text: "Learn" },
                  { icon: Users, text: "Collaborate" },
                  { icon: Rocket, text: "Build projects" },
                  { icon: Trophy, text: "Track progress" },
                ].map((item) => (
                  <Box
                    key={item.text}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        background:
                          "linear-gradient(135deg, rgba(12,92,173,0.14), rgba(18,184,232,0.12))",
                        color: "#0B5CAD",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <item.icon size={20} />
                    </Box>
                    <Typography
                      sx={{
                        color: "#03264A",
                        fontWeight: 700,
                        fontSize: 15,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Reveal>

            <Reveal delay={0.26}>
              <Box
                component="a"
                href="/register-your-school"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.25,
                  px: 3.5,
                  py: 1.75,
                  borderRadius: "14px",
                  background: "#03264A",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14.5,
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    background: "#062B55",
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 28px rgba(3,38,74,0.18)",
                  },
                }}
              >
                Join the Community
                <ArrowRight size={17} />
              </Box>
            </Reveal>
          </Box>

          <Box flex={1.1} sx={{ width: "100%", minWidth: 0 }}>
            <Reveal delay={0.15}>
              <Card
                sx={{
                  borderRadius: "24px",
                  border: "1px solid rgba(3, 38, 74, 0.08)",
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F4F8FC 100%)",
                  boxShadow: "0 30px 70px rgba(3, 38, 74, 0.14)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    px: 3,
                    py: 2.5,
                    borderBottom: "1px solid rgba(3,38,74,0.08)",
                    background: "#fff",
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: "#FF6B6B",
                    }}
                  />
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: "#F7C62F",
                    }}
                  />
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: "#5ECB72",
                    }}
                  />
                  <Typography
                    sx={{
                      ml: 2,
                      color: "#03264A",
                      fontSize: 13.5,
                      fontWeight: 700,
                    }}
                  >
                    ABDSC Dashboard — Student Portal
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0,1fr)",
                      sm: "repeat(2, minmax(0,1fr))",
                    },
                    gap: 2.5,
                    p: 3,
                  }}
                >
                  {[
                    {
                      icon: GraduationCap,
                      label: "Tracks enrolled",
                      value: "4",
                      accent: "#0B5CAD",
                    },
                    {
                      icon: PlayCircle,
                      label: "Lessons completed",
                      value: "128",
                      accent: "#12B8E8",
                    },
                    {
                      icon: Trophy,
                      label: "Challenges won",
                      value: "7",
                      accent: "#F7C62F",
                    },
                    {
                      icon: Award,
                      label: "Certificates",
                      value: "2",
                      accent: "#5ECB72",
                    },
                  ].map((m) => (
                    <Card
                      key={m.label}
                      sx={{
                        p: 2.5,
                        borderRadius: "16px",
                        border: "1px solid rgba(3,38,74,0.06)",
                        background: "#fff",
                        boxShadow: "none",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: m.accent,
                            background: `${m.accent}1A`,
                          }}
                        >
                          <m.icon size={18} />
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: 800,
                            fontSize: 24,
                            color: "#03264A",
                            lineHeight: 1,
                          }}
                        >
                          {m.value}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          color: "rgba(3,38,74,0.62)",
                          fontSize: 12.5,
                          fontWeight: 600,
                        }}
                      >
                        {m.label}
                      </Typography>
                    </Card>
                  ))}
                </Box>

                <Box sx={{ px: 3, pb: 3 }}>
                  <Card
                    sx={{
                      p: 3,
                      borderRadius: "18px",
                      background:
                        "linear-gradient(135deg, #03264A 0%, #0B5CAD 100%)",
                      color: "#fff",
                      boxShadow: "0 12px 28px rgba(3,38,74,0.25)",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontSize: 12.5,
                            color: "rgba(255,255,255,0.7)",
                            mb: 0.5,
                            fontWeight: 600,
                          }}
                        >
                          Software Development Track
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 16,
                            fontWeight: 800,
                            mb: 1.5,
                          }}
                        >
                          Progress: 72%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={72}
                          sx={{
                            width: { xs: 200, sm: 260 },
                            height: 8,
                            borderRadius: 4,
                            bgcolor: "rgba(255,255,255,0.18)",
                            "& .MuiLinearProgress-bar": {
                              borderRadius: 4,
                              background:
                                "linear-gradient(90deg,#F7C62F,#12B8E8)",
                            },
                          }}
                        />
                      </Box>
                      <Chip
                        label="Capstone Q"
                        icon={<MessageSquare size={14} />}
                        sx={{
                          background: "rgba(247,198,47,0.16)",
                          color: "#F7C62F",
                          border: "1px solid rgba(247,198,47,0.35)",
                          fontWeight: 700,
                          display: { xs: "none", sm: "inline-flex" },
                        }}
                      />
                    </Stack>
                  </Card>
                </Box>

                <Box
                  sx={{
                    px: 3,
                    pb: 3.5,
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0,1fr)",
                      sm: "repeat(2,minmax(0,1fr))",
                    },
                    gap: 2,
                  }}
                >
                  {[
                    {
                      title: "Live cohort session",
                      meta: "Today · 4:00 PM",
                      tags: ["UI/UX"],
                    },
                    {
                      title: "Capstone submissions",
                      meta: "Ends in 5 days",
                      tags: ["All tracks"],
                    },
                  ].map((c) => (
                    <Box
                      key={c.title}
                      sx={{
                        p: 2.5,
                        borderRadius: "16px",
                        border: "1px solid rgba(3,38,74,0.08)",
                        background: "#fff",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#03264A",
                          fontWeight: 800,
                          fontSize: 14.5,
                          mb: 0.5,
                        }}
                      >
                        {c.title}
                      </Typography>
                      <Typography
                        sx={{
                          color: "rgba(3,38,74,0.62)",
                          fontSize: 12.5,
                          mb: 1.5,
                        }}
                      >
                        {c.meta}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        {c.tags.map((t) => (
                          <Chip
                            key={t}
                            size="small"
                            icon={<Check size={12} />}
                            label={t}
                            sx={{
                              bgcolor: "rgba(12,92,173,0.08)",
                              color: "#0B5CAD",
                              border: "none",
                              fontWeight: 700,
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  ))}
                </Box>
              </Card>
            </Reveal>
          </Box>
        </Stack>
      </SectionContainer>
    </section>
  );
}
