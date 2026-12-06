"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import {
  GraduationCap,
  School,
  Users,
  Map,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import PrimaryButton from "@/components/ui/PrimaryButton";

const impacts = [
  {
    icon: GraduationCap,
    title: "For Students",
    body: "Gain in-demand digital skills, practical experience and future opportunities that set you apart in a competitive world.",
    delay: 0.1,
    accent: "#0B5CAD",
  },
  {
    icon: School,
    title: "For Schools",
    body: "Access structured training, recognition and a stronger academic profile that prepares every student for tomorrow.",
    delay: 0.18,
    accent: "#0B5CAD",
  },
  {
    icon: Users,
    title: "For The Community",
    body: "Build a tech-savvy generation that drives innovation and local development across Anambra communities.",
    delay: 0.26,
    accent: "#0B5CAD",
  },
  {
    icon: Map,
    title: "For Anambra State",
    body: "Create a skilled workforce and support the state's digital economy and long-term growth strategy.",
    delay: 0.34,
    accent: "#0B5CAD",
  },
];

export default function ImpactSection() {
  return (
    <section id="lasting-impact" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Grid container spacing={{ xs: 8, md: 10 }} alignItems="flex-start">
          <Grid item xs={12} md={5}>
            <Reveal>
              <SectionTitle
                eyebrow="Why ABDSC Matters"
                title={
                  <>
                    A Lasting Impact on Students,
                    <br />
                    Schools and{" "}
                    <span style={{ color: "#F7C62F" }}>Anambra</span>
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
                  maxWidth: 520,
                  mb: 5,
                }}
              >
                ABDSC is more than a programme — it&apos;s an investment in the
                future. By equipping students with digital skills, we are
                building a stronger, innovative and more competitive Anambra
                State.
              </Typography>
            </Reveal>
            <Reveal delay={0.16}>
              <PrimaryButton showArrow size="large" href="/#register">
                Register Your School
              </PrimaryButton>
            </Reveal>
          </Grid>

          <Grid item xs={12} md={7}>
            <Grid
              container
              spacing={{ xs: 3, sm: 3.5, md: 3.5 }}
              columns={{ xs: 2, sm: 2, md: 2 }}
            >
              {impacts.map((item) => (
                <Grid item xs={1} sm={1} md={1} key={item.title}>
                  <Reveal delay={item.delay}>
                    <Box
                      sx={{
                        height: "100%",
                        bgcolor: "#fff",
                        borderRadius: 4,
                        p: { xs: 3.25, md: 4 },
                        border: "1px solid rgba(3, 38, 74, 0.08)",
                        boxShadow: "0 10px 40px rgba(3, 38, 74, 0.05)",
                        transition:
                          "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                        "&:hover": {
                          transform: "translateY(-5px)",
                          boxShadow: "0 22px 56px rgba(3, 38, 74, 0.12)",
                          borderColor: "rgba(247,198,47,0.25)",
                        },
                      }}
                    >
                      <Stack direction="row" spacing={2.5} alignItems="flex-start">
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: "14px",
                            background:
                              "linear-gradient(135deg, rgba(11,92,173,0.12) 0%, rgba(18,184,232,0.14) 100%)",
                            color: "#0B5CAD",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <item.icon size={22} strokeWidth={2.2} />
                        </Box>
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography
                            sx={{
                              fontWeight: 800,
                              fontSize: 17,
                              color: "#03264A",
                              mb: 1,
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            sx={{
                              color: "rgba(3, 38, 74, 0.72)",
                              fontSize: 14.5,
                              lineHeight: 1.7,
                            }}
                          >
                            {item.body}
                          </Typography>
                        </Box>
                      </Stack>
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
