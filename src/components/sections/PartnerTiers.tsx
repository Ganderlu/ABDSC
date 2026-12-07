"use client";

import { Box, Grid, Stack, Typography } from "@mui/material";
import { Check, Crown } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";
import { partnerTiers } from "@/data/partners";

export default function PartnerTiers() {
  return (
    <section id="partner-tiers" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="PARTNERSHIP TIERS"
            title="Choose Your Level of Impact."
            subtitle="Whether you're a small business or a large enterprise, there's a partnership tier that aligns with your goals and lets you contribute meaningfully to Anambra's digital future."
            center
          />
        </Reveal>

        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
          {partnerTiers.map((tier, idx) => {
            const isFeatured = idx === 2;
            return (
              <Grid key={tier.tier} item xs={12} md={4}>
                <Reveal delay={0.08 * idx}>
                  <Box
                    sx={{
                      position: "relative",
                      height: "100%",
                      p: { xs: 4, md: 5 },
                      borderRadius: "20px",
                      background: isFeatured
                        ? "linear-gradient(160deg, #03264A 0%, #062B55 55%, #072E5E 100%)"
                        : "#FFFFFF",
                      border: isFeatured
                        ? "1px solid rgba(247, 198, 47, 0.35)"
                        : "1px solid rgba(3, 38, 74, 0.08)",
                      boxShadow: isFeatured
                        ? "0 24px 60px rgba(3, 38, 74, 0.30)"
                        : "0 4px 20px rgba(3, 38, 74, 0.06)",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: isFeatured
                          ? "0 30px 70px rgba(3, 38, 74, 0.40)"
                          : "0 16px 36px rgba(3, 38, 74, 0.12)",
                      },
                    }}
                  >
                    {isFeatured && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: -1,
                          right: 24,
                          px: 2.5,
                          py: 0.75,
                          borderRadius: "0 0 12px 12px",
                          background:
                            "linear-gradient(90deg, #F7C62F 0%, #E0B020 100%)",
                          color: "#03264A",
                          fontWeight: 800,
                          fontSize: 12,
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                        }}
                      >
                        <Crown size={14} />
                        Most Popular
                      </Box>
                    )}

                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isFeatured
                          ? "rgba(247, 198, 47, 0.16)"
                          : `linear-gradient(135deg, ${tier.accent}26 0%, ${tier.accent}0D 100%)`,
                        color: isFeatured ? "#F7C62F" : tier.accent,
                        mb: 3,
                      }}
                    >
                      <Crown size={26} />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: "1.6rem", md: "1.8rem" },
                        lineHeight: 1.15,
                        mb: 0.5,
                        color: isFeatured ? "#FFFFFF" : "#03264A",
                      }}
                    >
                      {tier.tier}
                    </Typography>
                    <Typography
                      sx={{
                        color: isFeatured
                          ? "rgba(255,255,255,0.68)"
                          : "rgba(3, 38, 74, 0.6)",
                        fontSize: 14,
                        mb: 3.5,
                        fontWeight: 600,
                      }}
                    >
                      {tier.badge}
                    </Typography>

                    <Stack spacing={1.75} sx={{ mb: 4 }}>
                      {tier.features.map((feature) => (
                        <Box
                          key={feature}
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
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              mt: 0.15,
                              background: isFeatured
                                ? "rgba(247, 198, 47, 0.18)"
                                : "rgba(247, 198, 47, 0.14)",
                              color: isFeatured ? "#F7C62F" : "#C99A10",
                            }}
                          >
                            <Check size={14} strokeWidth={3} />
                          </Box>
                          <Typography
                            sx={{
                              color: isFeatured
                                ? "rgba(255,255,255,0.86)"
                                : "rgba(3, 38, 74, 0.78)",
                              fontSize: "0.95rem",
                              lineHeight: 1.6,
                            }}
                          >
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <PrimaryButton
                      showArrow
                      fullWidth
                      href="#become-a-partner"
                      sx={
                        isFeatured
                          ? {
                              bgcolor: "#F7C62F",
                              color: "#03264A",
                            }
                          : {
                              bgcolor: "#03264A",
                              color: "#FFFFFF",
                              boxShadow: "none",
                              "&:hover": {
                                bgcolor: "#062B55",
                              },
                            }
                      }
                    >
                      Get Started
                    </PrimaryButton>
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
