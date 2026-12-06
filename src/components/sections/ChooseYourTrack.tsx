"use client";

import { Box, Grid, Typography, Link as MuiLink } from "@mui/material";
import {
  Code2,
  BrainCircuit,
  Palette,
  ShieldCheck,
  Megaphone,
  BarChart3,
  Brush,
  Lightbulb,
  ArrowRight,
  GraduationCap,
  Lock,
  Rocket,
  ShoppingBag,
  PieChart,
  Wand2,
  Sprout,
  Smartphone,
  Cpu,
  LayoutDashboard,
  Fingerprint,
  Share2,
  Database,
  Image as ImageIcon,
  LineChart,
  Layers,
  Bot,
  Paintbrush,
  Sparkles,
  Target,
  Briefcase,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import Reveal from "@/components/ui/Reveal";
import type { ElementType } from "react";

interface TrackCard {
  icon: ElementType;
  title: string;
  description: string;
  accent: string;
  accentBg: string;
  gradient: string;
  miniIcons: ElementType[];
  accentText: string;
  linkColor: string;
}

const tracks: TrackCard[] = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Learn to build web and mobile applications using modern programming technologies.",
    accent: "#0B5CAD",
    accentBg: "rgba(11,92,173,0.08)",
    gradient:
      "linear-gradient(100deg, #0B5CAD 0%, #062B55 55%, #12B8E8 100%)",
    miniIcons: [Code2, Smartphone, Rocket],
    accentText: "#0B5CAD",
    linkColor: "#0B5CAD",
  },
  {
    icon: Cpu,
    title: "AI & Emerging Technology",
    description:
      "Explore artificial intelligence, machine learning and future technologies shaping the world.",
    accent: "#6D4CFF",
    accentBg: "rgba(109,76,255,0.08)",
    gradient:
      "linear-gradient(100deg, #6D4CFF 0%, #3B1EB0 55%, #12B8E8 100%)",
    miniIcons: [BrainCircuit, Bot, Sparkles],
    accentText: "#6D4CFF",
    linkColor: "#6D4CFF",
  },
  {
    icon: LayoutDashboard,
    title: "UI/UX Design",
    description:
      "Design beautiful and user-friendly experiences for web and mobile products.",
    accent: "#12B8E8",
    accentBg: "rgba(18,184,232,0.09)",
    gradient:
      "linear-gradient(100deg, #12B8E8 0%, #0B5CAD 55%, #062B55 100%)",
    miniIcons: [Layers, Palette, Wand2],
    accentText: "#12B8E8",
    linkColor: "#12B8E8",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Learn how to protect systems, networks and data in the digital world.",
    accent: "#0B8F6E",
    accentBg: "rgba(11,143,110,0.08)",
    gradient:
      "linear-gradient(100deg, #062B55 0%, #0B8F6E 55%, #12B8E8 100%)",
    miniIcons: [Lock, Fingerprint, ShieldCheck],
    accentText: "#0B8F6E",
    linkColor: "#0B8F6E",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Master online strategies to build brands, grow audiences and drive results.",
    accent: "#E04F9F",
    accentBg: "rgba(224,79,159,0.08)",
    gradient:
      "linear-gradient(100deg, #E04F9F 0%, #A134C2 55%, #F7C62F 100%)",
    miniIcons: [Share2, Megaphone, Target],
    accentText: "#E04F9F",
    linkColor: "#E04F9F",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description:
      "Turn data into insights and make informed decisions with real-world tools.",
    accent: "#0B5CAD",
    accentBg: "rgba(11,92,173,0.08)",
    gradient:
      "linear-gradient(100deg, #062B55 0%, #0B5CAD 55%, #12B8E8 100%)",
    miniIcons: [PieChart, Database, LineChart],
    accentText: "#0B5CAD",
    linkColor: "#0B5CAD",
  },
  {
    icon: Brush,
    title: "Graphics & Creative Design",
    description:
      "Bring ideas to life with professional design tools and creative skills.",
    accent: "#F79A2F",
    accentBg: "rgba(247,154,47,0.1)",
    gradient:
      "linear-gradient(100deg, #F7C62F 0%, #F79A2F 55%, #E04F9F 100%)",
    miniIcons: [ImageIcon, Paintbrush, Palette],
    accentText: "#E08A10",
    linkColor: "#E08A10",
  },
  {
    icon: Lightbulb,
    title: "Entrepreneurship",
    description:
      "Learn how to turn ideas into sustainable businesses and create real impact.",
    accent: "#6D4CFF",
    accentBg: "rgba(109,76,255,0.08)",
    gradient:
      "linear-gradient(100deg, #6D4CFF 0%, #0B5CAD 55%, #062B55 100%)",
    miniIcons: [Sprout, Briefcase, ShoppingBag],
    accentText: "#6D4CFF",
    linkColor: "#6D4CFF",
  },
];

function MiniAccentRow({
  icons,
  color,
}: {
  icons: ElementType[];
  color: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.25,
        alignItems: "center",
      }}
    >
      {icons.map((I, i) => (
        <Box
          key={i}
          sx={{
            width: 30,
            height: 30,
            borderRadius: "9px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            opacity: 0.92,
            flexShrink: 0,
          }}
        >
          <I size={16} strokeWidth={2.1} />
        </Box>
      ))}
    </Box>
  );
}

export default function ChooseYourTrack() {
  return (
    <section id="tracks" style={{ background: "#FFFFFF" }}>
      <SectionContainer>
        <Reveal>
          <Box
            sx={{
              display: { xs: "block", md: "flex" },
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 4,
              mb: { xs: 6, md: 9 },
            }}
          >
            <Box sx={{ maxWidth: 640 }}>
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
                OUR DIGITAL TRACKS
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
                Choose Your Track
              </Typography>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.72)",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  lineHeight: 1.75,
                  maxWidth: 620,
                }}
              >
                We offer 8 specialized digital tracks, each designed to equip
                you with practical skills, industry-relevant knowledge and
                real-world experience.
              </Typography>
            </Box>

            <Box
              sx={{
                minWidth: { md: 320, lg: 380 },
                display: { xs: "none", md: "flex" },
                alignItems: "flex-start",
                gap: 2,
                p: 3,
                borderRadius: 3,
                bgcolor: "#F4F8FC",
                border: "1px solid rgba(11,92,173,0.12)",
                mt: { md: 1 },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "14px",
                  bgcolor: "rgba(11,92,173,0.1)",
                  color: "#0B5CAD",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={24} strokeWidth={2.1} />
              </Box>
              <Typography
                sx={{
                  color: "rgba(3, 38, 74, 0.74)",
                  fontSize: "0.92rem",
                  lineHeight: 1.6,
                }}
              >
                Each track includes expert-led training, practical projects
                and mentorship to help you build a strong digital career
                foundation.
              </Typography>
            </Box>
          </Box>
        </Reveal>

        <Grid container spacing={{ xs: 3, sm: 3.5, md: 4 }}>
          {tracks.map((t, idx) => {
            const Icon = t.icon;
            return (
              <Grid item xs={12} sm={6} lg={3} key={t.title}>
                <Reveal delay={0.04 * idx}>
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "16px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(3,38,74,0.08)",
                      boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                      overflow: "hidden",
                      transition:
                        "transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow:
                          "0 28px 60px rgba(3, 38, 74, 0.14)",
                        borderColor: `${t.accent}33`,
                        "& .track-card-bottom": {
                          transform: "translateY(0)",
                          opacity: 1,
                        },
                        "& .track-card-icon": {
                          transform: "scale(1.08) rotate(-3deg)",
                        },
                      },
                    }}
                  >
                    <Box sx={{ p: { xs: 3, sm: 3.5, md: 4 }, flex: 1, display: "flex", flexDirection: "column" }}>
                      <Box
                        className="track-card-icon"
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: "16px",
                          bgcolor: t.accentBg,
                          color: t.accent,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                          transition: "transform 0.4s ease",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={26} strokeWidth={2.1} />
                      </Box>

                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: "#03264A",
                          fontSize: { xs: "1.1rem", md: "1.15rem" },
                          mb: 1.5,
                          lineHeight: 1.28,
                        }}
                      >
                        {t.title}
                      </Typography>
                      <Typography
                        sx={{
                          color: "rgba(3, 38, 74, 0.7)",
                          fontSize: "0.93rem",
                          lineHeight: 1.7,
                          mb: 3,
                          flex: 1,
                        }}
                      >
                        {t.description}
                      </Typography>

                      <MuiLink
                        href="#"
                        underline="none"
                        sx={{
                          color: t.linkColor,
                          fontWeight: 700,
                          fontSize: "0.92rem",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.75,
                          alignSelf: "flex-start",
                          transition: "gap 0.3s ease",
                          "&:hover": {
                            gap: 1.5,
                            color: t.accent,
                          },
                        }}
                      >
                        Learn More
                        <ArrowRight size={16} strokeWidth={2.3} />
                      </MuiLink>
                    </Box>

                    <Box
                      className="track-card-bottom"
                      sx={{
                        position: "relative",
                        height: { xs: 108, sm: 112, md: 120 },
                        background: t.gradient,
                        color: "#fff",
                        overflow: "hidden",
                        transition: "all 0.5s ease",
                        transform: "translateY(0)",
                        opacity: 1,
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 60%)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          right: { xs: 16, sm: 20, md: 24 },
                          bottom: { xs: 14, sm: 16, md: 18 },
                          display: "flex",
                          gap: 1.25,
                        }}
                      >
                        <MiniAccentRow icons={t.miniIcons} color="#fff" />
                      </Box>

                      <Box
                        sx={{
                          position: "absolute",
                          left: { xs: 16, sm: 20, md: 24 },
                          bottom: { xs: 14, sm: 16, md: 18 },
                          opacity: 0.18,
                          color: "#fff",
                        }}
                      >
                        <Icon size={72} strokeWidth={1.6} />
                      </Box>

                      <Box
                        sx={{
                          position: "absolute",
                          right: { xs: 0, sm: 10, md: 20 },
                          top: { xs: -20, sm: -22, md: -30 },
                          width: { xs: 140, sm: 170, md: 200 },
                          height: { xs: 140, sm: 170, md: 200 },
                          borderRadius: "50%",
                          background:
                            "radial-gradient(circle, rgba(255,255,255,0.14) 0%, transparent 62%)",
                        }}
                      />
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
