"use client";

import { Box, Stack, Typography } from "@mui/material";
import { Handshake, ArrowUpRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";

export default function PartnersCTA() {
  return (
    <section id="become-a-partner">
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
                  "radial-gradient(50% 50% at 85% 30%, rgba(247,198,47,0.22) 0%, transparent 60%), radial-gradient(40% 60% at 10% 100%, rgba(18,184,232,0.20) 0%, transparent 60%)",
                zIndex: 0,
              }}
            />
            <Box
              sx={{
                position: "absolute",
                right: { xs: -10, md: 24, lg: 56 },
                top: { xs: -10, md: 24, lg: 32 },
                zIndex: 1,
                opacity: 0.1,
                display: { xs: "none", md: "block" },
              }}
              aria-hidden="true"
            >
              <Handshake size={180} strokeWidth={1.2} color="#FFFFFF" />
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
                    display: "inline-block",
                    px: 2.5,
                    py: 0.75,
                    borderRadius: "10px",
                    bgcolor: "rgba(247, 198, 47, 0.16)",
                    color: "#F7C62F",
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    mb: 3,
                  }}
                >
                  Join the Movement
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1.9rem", md: "2.5rem", lg: "2.9rem" },
                    color: "#fff",
                    fontWeight: 800,
                    lineHeight: 1.18,
                    mb: 2,
                    "& .accent": { color: "#F7C62F" },
                  }}
                >
                  Let&apos;s Build Anambra&apos;s Digital Future
                  <br />
                  <span className="accent">Together.</span>
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    fontSize: { xs: 15.5, md: 16.5 },
                    lineHeight: 1.75,
                    maxWidth: 640,
                    mb: 0,
                  }}
                >
                  Whether you want to sponsor a cohort, provide mentorship,
                  supply tools, or fund scholarships — there is a meaningful
                  role for every organisation. Get in touch and let&apos;s
                  design a partnership that creates lasting impact.
                </Typography>
              </Box>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ width: { xs: "100%", lg: "auto" } }}
              >
                <PrimaryButton
                  showArrow
                  size="large"
                  href="mailto:partners@abdschallenge.ng"
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: { xs: 15, md: 16 },
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  Become a Partner
                </PrimaryButton>
                <SecondaryButton
                  transparent
                  showArrow
                  size="large"
                  href="#partners-contact"
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: { xs: 15, md: 16 },
                    width: { xs: "100%", sm: "auto" },
                    borderColor: "rgba(255,255,255,0.42)",
                    color: "#fff",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.08)",
                      borderColor: "rgba(255,255,255,0.72)",
                      color: "#fff",
                    },
                    "& .MuiButton-endIcon": { color: "#F7C62F" },
                  }}
                  endIcon={<ArrowUpRight size={18} />}
                >
                  Talk to Us
                </SecondaryButton>
              </Stack>
            </Stack>
          </Box>
        </Reveal>
      </SectionContainer>
    </section>
  );
}
