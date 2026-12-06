"use client";

import { Box, Grid, Typography } from "@mui/material";
import {
  FileText,
  Users,
  Laptop,
  GraduationCap,
  Code2,
  Trophy,
  Rocket,
  Award,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import type { ElementType } from "react";

interface Milestone {
  number: string;
  icon: ElementType;
  title: string;
  date: string;
  description: string;
  phase: string;
  phaseLabel: string;
  row: "top" | "bottom";
}

const milestones: Milestone[] = [
  {
    number: "01",
    icon: FileText,
    title: "School Registration",
    date: "Aug – Sep 2026",
    description:
      "Schools register for the challenge and complete the online application process.",
    phase: "Phase 1",
    phaseLabel: "Get Started",
    row: "top",
  },
  {
    number: "02",
    icon: Users,
    title: "Student Selection",
    date: "Sep – Oct 2026",
    description:
      "Approved schools nominate students. Selection is based on interest, basic skills and potential.",
    phase: "Phase 2",
    phaseLabel: "Choose the Best",
    row: "top",
  },
  {
    number: "03",
    icon: Laptop,
    title: "Digital Assessment",
    date: "Oct – Nov 2026",
    description:
      "Selected students take an online assessment to determine their readiness.",
    phase: "Phase 3",
    phaseLabel: "Assess & Identify",
    row: "top",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Intensive Training",
    date: "Nov 2026 – Jan 2027",
    description:
      "Students receive hands-on training from industry experts and mentors in their chosen tracks.",
    phase: "Phase 4",
    phaseLabel: "Build Skills",
    row: "top",
  },
  {
    number: "05",
    icon: Code2,
    title: "Project Showcase",
    date: "Jan – Feb 2027",
    description:
      "Students work on real-world projects and present their solutions to a panel of judges.",
    phase: "Phase 5",
    phaseLabel: "Show What You've Learned",
    row: "bottom",
  },
  {
    number: "06",
    icon: Trophy,
    title: "Final Examination",
    date: "Feb 2027",
    description:
      "Students take a final exam to validate their skills and knowledge.",
    phase: "Phase 6",
    phaseLabel: "Prove It",
    row: "bottom",
  },
  {
    number: "07",
    icon: Rocket,
    title: "Empowerment & Internship",
    date: "Mar 2027",
    description:
      "Outstanding students gain access to internships, scholarships and tech opportunities.",
    phase: "Phase 7",
    phaseLabel: "Go Further",
    row: "bottom",
  },
  {
    number: "08",
    icon: Award,
    title: "Graduation & Fellowship",
    date: "Apr 2027",
    description:
      "Top performers receive certification, mentorship and long-term opportunities.",
    phase: "Phase 8",
    phaseLabel: "Future Ready",
    row: "bottom",
  },
];

const nodeAccent = "#0B5CAD";
const nodeAccentLight = "rgba(11,92,173,0.08)";
const lineColor = "rgba(11,92,173,0.35)";

function TopRow() {
  const top = milestones.filter((m) => m.row === "top");
  return (
    <Grid container spacing={{ lg: 3, xl: 4 }} sx={{ position: "relative" }}>
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          left: { lg: "calc(12.5% + 20px)", xl: "calc(12.5% + 28px)" },
          right: { lg: "calc(12.5% + 20px)", xl: "calc(12.5% + 28px)" },
          bottom: -20,
          height: 2,
          bgcolor: lineColor,
          borderRadius: 2,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      {top.map((m, idx) => {
        const Icon = m.icon;
        return (
          <Grid item xs={12} sm={6} lg={3} key={m.title} sx={{ position: "relative", zIndex: 1 }}>
            <Reveal delay={0.04 * idx}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  borderRadius: "16px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid rgba(3,38,74,0.08)",
                  boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                  transition:
                    "transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 24px 50px rgba(3,38,74,0.12)",
                    borderColor: "rgba(11,92,173,0.25)",
                    "& .tl-node": {
                      transform: "scale(1.05)",
                      boxShadow:
                        "0 0 0 6px rgba(11,92,173,0.12), 0 10px 28px rgba(11,92,173,0.25)",
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    display: { xs: "flex", lg: "none" },
                    alignItems: "center",
                    gap: 2,
                    p: { xs: "18px 18px 4px 18px", sm: "22px 22px 6px 22px" },
                  }}
                >
                  <MilestoneNode number={m.number} Icon={Icon} />
                  <MobileHeading date={m.date} title={m.title} />
                </Box>

                <Box sx={{ display: { xs: "none", lg: "block" } }}>
                  <Box
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      top: { lg: -26, xl: -30 },
                      zIndex: 2,
                    }}
                  >
                    <MilestoneNode number={m.number} Icon={Icon} />
                  </Box>
                  <Box sx={{ p: { lg: "72px 24px 24px 24px", xl: "82px 28px 28px 28px" } }}>
                    <DateBadge date={m.date} centered />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#03264A",
                        fontSize: { lg: "1.04rem", xl: "1.08rem" },
                        textAlign: "center",
                        mt: 2,
                        mb: 1.25,
                        lineHeight: 1.28,
                      }}
                    >
                      {m.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(3,38,74,0.72)",
                        fontSize: "0.89rem",
                        lineHeight: 1.68,
                        textAlign: "center",
                        mb: 2,
                      }}
                    >
                      {m.description}
                    </Typography>
                    <PhaseRow phase={m.phase} phaseLabel={m.phaseLabel} centered />
                  </Box>
                </Box>

                <Box sx={{ display: { xs: "block", lg: "none" } }}>
                  <Box sx={{ p: "0 18px 18px 18px", sm: "0 22px 22px 22px" }}>
                    <Typography
                      sx={{
                        color: "rgba(3,38,74,0.72)",
                        fontSize: "0.92rem",
                        lineHeight: 1.7,
                        mb: 2,
                      }}
                    >
                      {m.description}
                    </Typography>
                    <PhaseRow phase={m.phase} phaseLabel={m.phaseLabel} />
                  </Box>
                </Box>

                {idx !== top.length - 1 && (
                  <ArrowTagRight />
                )}
              </Box>
            </Reveal>
          </Grid>
        );
      })}
    </Grid>
  );
}

function BottomRow() {
  const bottom = [...milestones.filter((m) => m.row === "bottom")].reverse();
  const originalBottom = milestones.filter((m) => m.row === "bottom");
  return (
    <Grid container spacing={{ lg: 3, xl: 4 }} sx={{ position: "relative", mt: { lg: 10, xl: 12 } }}>
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          left: { lg: "calc(12.5% + 20px)", xl: "calc(12.5% + 28px)" },
          right: { lg: "calc(12.5% + 20px)", xl: "calc(12.5% + 28px)" },
          top: -20,
          height: 2,
          bgcolor: lineColor,
          borderRadius: 2,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          left: -2,
          top: -20,
          width: 2,
          height: 40,
          bgcolor: lineColor,
          borderRadius: 2,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          right: -2,
          bottom: { lg: "calc(100% - 20px)", xl: "calc(100% - 20px)" },
          width: 2,
          height: 40,
          bgcolor: lineColor,
          borderRadius: 2,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      {bottom.map((m, displayIdx) => {
        const realIdx = originalBottom.findIndex((o) => o.title === m.title);
        const Icon = m.icon;
        return (
          <Grid item xs={12} sm={6} lg={3} key={m.title} sx={{ position: "relative", zIndex: 1 }}>
            <Reveal delay={0.04 * (displayIdx + 4)}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  borderRadius: "16px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid rgba(3,38,74,0.08)",
                  boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                  transition:
                    "transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 24px 50px rgba(3,38,74,0.12)",
                    borderColor: "rgba(11,92,173,0.25)",
                    "& .tl-node": {
                      transform: "scale(1.05)",
                      boxShadow:
                        "0 0 0 6px rgba(11,92,173,0.12), 0 10px 28px rgba(11,92,173,0.25)",
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    display: { xs: "flex", lg: "none" },
                    alignItems: "center",
                    gap: 2,
                    p: { xs: "18px 18px 4px 18px", sm: "22px 22px 6px 22px" },
                  }}
                >
                  <MilestoneNode number={m.number} Icon={Icon} />
                  <MobileHeading date={m.date} title={m.title} />
                </Box>

                <Box sx={{ display: { xs: "none", lg: "block" } }}>
                  <Box sx={{ p: { lg: "24px 24px 72px 24px", xl: "28px 28px 82px 28px" } }}>
                    <PhaseRow phase={m.phase} phaseLabel={m.phaseLabel} centered />
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#03264A",
                        fontSize: { lg: "1.04rem", xl: "1.08rem" },
                        textAlign: "center",
                        mt: 2,
                        mb: 1.25,
                        lineHeight: 1.28,
                      }}
                    >
                      {m.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(3,38,74,0.72)",
                        fontSize: "0.89rem",
                        lineHeight: 1.68,
                        textAlign: "center",
                        mb: 2,
                      }}
                    >
                      {m.description}
                    </Typography>
                    <DateBadge date={m.date} centered />
                  </Box>
                  <Box
                    sx={{
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      bottom: { lg: -26, xl: -30 },
                      zIndex: 2,
                    }}
                  >
                    <MilestoneNode number={m.number} Icon={Icon} />
                  </Box>
                </Box>

                <Box sx={{ display: { xs: "block", lg: "none" } }}>
                  <Box sx={{ p: "0 18px 18px 18px", sm: "0 22px 22px 22px" }}>
                    <Typography
                      sx={{
                        color: "rgba(3,38,74,0.72)",
                        fontSize: "0.92rem",
                        lineHeight: 1.7,
                        mb: 2,
                      }}
                    >
                      {m.description}
                    </Typography>
                    <PhaseRow phase={m.phase} phaseLabel={m.phaseLabel} />
                  </Box>
                </Box>

                {displayIdx !== bottom.length - 1 && (
                  <ArrowTagLeft />
                )}
                {realIdx === 0 && (
                  <ArrowTagRight />
                )}
              </Box>
            </Reveal>
          </Grid>
        );
      })}
    </Grid>
  );
}

function MilestoneNode({
  number,
  Icon,
}: {
  number: string;
  Icon: ElementType;
}) {
  return (
    <Box
      className="tl-node"
      sx={{
        position: "relative",
        width: 54,
        height: 54,
        borderRadius: "50%",
        bgcolor: nodeAccent,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition:
          "transform 0.4s ease, box-shadow 0.4s ease, background 0.4s ease",
        boxShadow:
          "0 0 0 6px rgba(11,92,173,0.08), 0 10px 22px rgba(11,92,173,0.22)",
        "&::after": {
          content: `"${number}"`,
          position: "absolute",
          left: -28,
          top: -1,
          width: 24,
          height: 24,
          borderRadius: "50%",
          bgcolor: nodeAccentLight,
          color: nodeAccent,
          fontSize: 10.5,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `1px solid rgba(11,92,173,0.2)`,
        },
      }}
    >
      <Icon size={22} strokeWidth={2.2} />
    </Box>
  );
}

function MobileHeading({ date, title }: { date: string; title: string }) {
  return (
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <DateBadge date={date} />
      <Typography
        sx={{
          fontWeight: 800,
          color: "#03264A",
          fontSize: "1.05rem",
          lineHeight: 1.28,
          mt: 0.5,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

function DateBadge({
  date,
  centered,
}: {
  date: string;
  centered?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        px: 1.5,
        py: "4px",
        borderRadius: 999,
        bgcolor: nodeAccentLight,
        color: nodeAccent,
        fontSize: 11.5,
        fontWeight: 700,
        letterSpacing: "0.01em",
        ...(centered ? { mx: "auto" } : undefined),
        ...(centered ? { display: "inline-flex" } : undefined),
      }}
    >
      {date}
    </Box>
  );
}

function PhaseRow({
  phase,
  phaseLabel,
  centered,
}: {
  phase: string;
  phaseLabel: string;
  centered?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: centered ? "center" : "flex-start",
        gap: 1,
        mt: 0.5,
        px: 1.5,
        py: 1,
        borderRadius: 999,
        bgcolor: "#F4F8FC",
        border: "1px solid rgba(11,92,173,0.08)",
      }}
    >
      <Typography
        sx={{
          color: nodeAccent,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.05em",
        }}
      >
        {phase}
      </Typography>
      <Box
        sx={{
          width: 3,
          height: 3,
          borderRadius: "50%",
          bgcolor: "rgba(11,92,173,0.45)",
        }}
      />
      <Typography
        sx={{
          color: "rgba(3,38,74,0.68)",
          fontSize: 11,
          fontWeight: 600,
        }}
      >
        {phaseLabel}
      </Typography>
    </Box>
  );
}

function ArrowTagRight() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: { xs: "none", lg: "flex" },
        position: "absolute",
        right: -16,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 3,
        width: 32,
        height: 32,
        borderRadius: "50%",
        bgcolor: "#FFFFFF",
        border: `2px solid ${lineColor}`,
        alignItems: "center",
        justifyContent: "center",
        color: nodeAccent,
      }}
    >
      <ArrowRight size={14} strokeWidth={2.5} />
    </Box>
  );
}

function ArrowTagLeft() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: { xs: "none", lg: "flex" },
        position: "absolute",
        left: -16,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 3,
        width: 32,
        height: 32,
        borderRadius: "50%",
        bgcolor: "#FFFFFF",
        border: `2px solid ${lineColor}`,
        alignItems: "center",
        justifyContent: "center",
        color: nodeAccent,
      }}
    >
      <ArrowLeft size={14} strokeWidth={2.5} />
    </Box>
  );
}

export default function KeyDatesMilestones() {
  return (
    <section id="journey" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 }, mx: "auto", maxWidth: 720 }}>
            <Typography
              sx={{
                color: nodeAccent,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontSize: { xs: 11, md: 12.5 },
                mb: 2,
              }}
            >
              THE JOURNEY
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
              Key Dates &amp;{" "}
              <Box component="span" sx={{ color: nodeAccent }}>
                Milestones
              </Box>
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
              From registration to graduation, here&apos;s how the ABDSC
              journey unfolds.
            </Typography>
          </Box>
        </Reveal>

        <Box sx={{ position: "relative", mt: { lg: 3, xl: 4 } }}>
          <TopRow />
          <BottomRow />
        </Box>
      </SectionContainer>
    </section>
  );
}
