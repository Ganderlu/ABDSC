"use client";

import { useState, useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import {
  Building2,
  Sparkles,
  CalendarDays,
  Trophy,
  MapPin,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";
import { heroCarouselImages, heroStudentsImage } from "@/data/images";

const heroIndicators = [
  { icon: Building2, label: "Secondary Schools" },
  { icon: Sparkles, label: "Digital Skills" },
  { icon: CalendarDays, label: "6–7 Month Training" },
  { icon: Trophy, label: "Talent Empowerment" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroCarouselImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home">
      <Box
        sx={{
          background:
            "linear-gradient(115deg, #03264A 0%, #062B55 55%, #072E5E 100%)",
          position: "relative",
          overflow: "hidden",
          isolation: "isolate",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, #03264A 0%, rgba(3,38,74,0.92) 34%, rgba(3,38,74,0.66) 60%, rgba(3,38,74,0.32) 100%)",
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(60% 60% at 92% 12%, rgba(18,184,232,0.20) 0%, transparent 60%), radial-gradient(50% 50% at 8% 94%, rgba(247,198,47,0.18) 0%, transparent 62%)",
            },
          }}
        >
          <Box
            component="img"
            src={heroStudentsImage}
            alt="Nigerian secondary-school students using laptops"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 30%",
              display: { xs: "none", md: "block" },
            }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            right: { md: 28, lg: 48, xl: 80 },
            top: { md: 32, lg: 56 },
            display: { xs: "none", md: "flex" },
            alignItems: "flex-start",
            gap: 2,
            zIndex: 1,
          }}
        >
          <svg
            width="78"
            height="74"
            viewBox="0 0 78 74"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M39 2L46.5 19.5L65.5 22L52 35L55.5 54L39 45.5L22.5 54L26 35L12.5 22L31.5 19.5L39 2Z"
              stroke="#F7C62F"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <Box sx={{ color: "#fff" }}>
            <Typography sx={{ fontWeight: 700, fontSize: 15, lineHeight: 1.25 }}>
              A Brighter
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 15,
                color: "#F7C62F",
                lineHeight: 1.25,
              }}
            >
              Digital Future
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 15, lineHeight: 1.25 }}>
              for Anambra
            </Typography>
          </Box>
        </Box>

        <SectionContainer
          sx={{
            py: { xs: 8, md: 12, lg: 14 },
            position: "relative",
            zIndex: 2,
          }}
        >
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={{ xs: 8, lg: 10 }}
            alignItems="center"
          >
            <Box flex={1.05} sx={{ minWidth: 0 }}>
              <Reveal>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    fontSize: { xs: 11, md: 12.5 },
                    mb: 2.5,
                  }}
                >
                  ANAMBRA BEST DIGITAL STUDENT CHALLENGE
                </Typography>
              </Reveal>

              <Reveal delay={0.08}>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "2.4rem",
                      sm: "3rem",
                      md: "3.6rem",
                      lg: "4rem",
                    },
                    lineHeight: 1.08,
                    fontWeight: 800,
                    color: "#fff",
                    mb: 3.5,
                    "& .accent": { color: "#F7C62F" },
                  }}
                >
                  Discover the
                  <br />
                  Digital Talent That Will
                  <br />
                  Shape <span className="accent">Anambra&apos;s Future.</span>
                </Typography>
              </Reveal>

              <Reveal delay={0.16}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    fontSize: { xs: 16, md: 18 },
                    lineHeight: 1.75,
                    maxWidth: 580,
                    mb: 5,
                  }}
                >
                  A statewide digital talent discovery and development programme
                  for secondary school students in Anambra State. Learn. Build.
                  Compete. Get Certified. Be Empowered.
                </Typography>
              </Reveal>

              <Reveal delay={0.24}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{ mb: 7 }}
                >
                  <PrimaryButton
                    showArrow
                    size="large"
                    href="/register-your-school"
                  >
                    Register Your School
                  </PrimaryButton>
                  <SecondaryButton
                    transparent
                    size="large"
                    href="/how-it-works"
                    sx={{
                      borderColor: "rgba(255,255,255,0.4)",
                      color: "#fff",
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.08)",
                        borderColor: "rgba(255,255,255,0.7)",
                        color: "#fff",
                      },
                    }}
                  >
                    Explore the Programme
                  </SecondaryButton>
                </Stack>
              </Reveal>

              <Reveal delay={0.32}>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, minmax(0, 1fr))",
                      sm: "repeat(2, minmax(0, 1fr))",
                      md: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: { xs: 3, sm: 4 },
                  }}
                >
                  {heroIndicators.map((item) => (
                    <Box
                      key={item.label}
                      sx={{ display: "flex", alignItems: "center", gap: 1.75 }}
                    >
                      <Box
                        sx={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "rgba(255,255,255,0.08)",
                          color: "#F7C62F",
                          flexShrink: 0,
                        }}
                      >
                        <item.icon size={14} strokeWidth={2.5} />
                      </Box>
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.88)",
                          fontSize: { xs: 12.5, sm: 13.5 },
                          fontWeight: 600,
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Reveal>
            </Box>

            <Box
              flex={1}
              sx={{
                minWidth: 0,
                width: "100%",
                position: "relative",
                zIndex: 1,
              }}
            >
              <Reveal delay={0.18}>
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: { xs: 3, md: 4 },
                    overflow: "hidden",
                    boxShadow: "0 30px 80px rgba(3, 38, 74, 0.55)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.45) 100%)",
                      pointerEvents: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: {
                        xs: 380,
                        sm: 460,
                        md: 540,
                        lg: 600,
                      },
                    }}
                  >
                    {heroCarouselImages.map((src, index) => (
                      <Box
                        key={src}
                        component="img"
                        src={src}
                        alt={`Anambra school students — image ${index + 1}`}
                        sx={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          opacity: index === activeIndex ? 1 : 0,
                          transition: "opacity 0.8s ease-in-out",
                        }}
                      />
                    ))}
                  </Box>
                  <Box
                    sx={{
                      position: "absolute",
                      left: { xs: 18, sm: 32, md: 44 },
                      bottom: { xs: 22, sm: 36, md: 52 },
                      px: 2.5,
                      py: 1.75,
                      borderRadius: 3,
                      background:
                        "rgba(6, 43, 85, 0.72)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "rgba(247,198,47,0.18)",
                        color: "#F7C62F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Sparkles size={18} />
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: 14,
                          fontWeight: 700,
                          lineHeight: 1.2,
                        }}
                      >
                        Learn. Build. Innovate.
                      </Typography>
                      <Typography
                        sx={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}
                      >
                        Anambra&apos;s next generation of creators.
                      </Typography>
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      position: "absolute",
                      right: { xs: 14, md: 28 },
                      top: { xs: 14, md: 28 },
                      display: { xs: "none", md: "flex" },
                      alignItems: "center",
                      gap: 1.25,
                      px: 1.75,
                      py: 1.25,
                      borderRadius: 2.5,
                      background: "rgba(255,255,255,0.92)",
                      boxShadow: "0 10px 30px rgba(3,38,74,0.35)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: "rgba(12, 92, 173, 0.12)",
                        color: "#0B5CAD",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MapPin size={14} />
                    </Box>
                    <Typography
                      sx={{
                        color: "#03264A",
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      Anambra State, Nigeria
                    </Typography>
                  </Box>
                </Box>
              </Reveal>
            </Box>
          </Stack>
        </SectionContainer>
      </Box>
    </section>
  );
}
