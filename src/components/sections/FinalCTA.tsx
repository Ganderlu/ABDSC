"use client";

import { Box, Stack, Typography } from "@mui/material";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";

function AnambraOutline() {
  return (
    <svg
      width="140"
      height="140"
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M70 12C80 16 95 14 104 22C116 32 125 44 122 60C120 72 126 82 118 92C112 100 105 110 94 114C84 118 70 124 58 120C46 116 34 112 28 100C20 86 16 72 22 58C26 46 34 30 48 22C56 17 64 10 70 12Z"
        stroke="rgba(247,198,47,0.8)"
        strokeWidth="2"
        strokeDasharray="4 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="70" cy="68" r="4" fill="#F7C62F" />
      <circle cx="52" cy="80" r="3" fill="#12B8E8" />
      <circle cx="88" cy="56" r="3" fill="#12B8E8" />
      <circle cx="76" cy="94" r="3" fill="#12B8E8" />
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section id="register">
      <SectionContainer>
        <Reveal>
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: { xs: 4, md: 6 },
              background:
                "linear-gradient(135deg, #03264A 0%, #062B55 45%, #072E5E 100%)",
              boxShadow: "0 30px 80px rgba(3, 38, 74, 0.35)",
              p: { xs: 5, md: 8, lg: 9 },
              isolation: "isolate",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                opacity: 0.5,
                background:
                  "radial-gradient(50% 50% at 85% 30%, rgba(247,198,47,0.2) 0%, transparent 60%), radial-gradient(40% 60% at 10% 100%, rgba(18,184,232,0.18) 0%, transparent 60%)",
                zIndex: 0,
              }}
            />
            <Box
              sx={{
                position: "absolute",
                right: { xs: -10, md: 24, lg: 56 },
                top: { xs: -10, md: 24, lg: 32 },
                zIndex: 1,
                opacity: 0.85,
              }}
            >
              <AnambraOutline />
            </Box>

            <Stack
              direction={{ xs: "column", lg: "row" }}
              spacing={5}
              alignItems="center"
              sx={{ position: "relative", zIndex: 2 }}
            >
              <Box flex={1.1}>
                <Typography
                  sx={{
                    fontSize: { xs: "1.9rem", md: "2.5rem", lg: "2.9rem" },
                    color: "#fff",
                    fontWeight: 800,
                    lineHeight: 1.18,
                    mb: 2,
                  }}
                >
                  Your School Could Be Where Anambra&apos;s Next{" "}
                  <span style={{ color: "#F7C62F" }}>Digital Innovator</span>{" "}
                  Is Discovered.
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    fontSize: { xs: 15.5, md: 16.5 },
                    lineHeight: 1.75,
                    maxWidth: 640,
                  }}
                >
                  Register your school today and open the door for your
                  students to learn, build, compete, get certified and be
                  empowered for the digital economy.
                </Typography>
              </Box>
              <Box
                sx={{
                  width: { xs: "100%", lg: "auto" },
                  display: "flex",
                  justifyContent: { xs: "flex-start", lg: "flex-end" },
                }}
              >
                <PrimaryButton
                  showArrow
                  size="large"
                  href="/register-your-school"
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: { xs: 15, md: 16 },
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  Register Your School
                </PrimaryButton>
              </Box>
            </Stack>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
