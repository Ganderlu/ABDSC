"use client";

import { Box, Grid, Typography } from "@mui/material";
import { ArrowUpRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { partnerCategories } from "@/data/partners";

export default function PartnersValue() {
  return (
    <section id="partner-categories" style={{ background: "#FFFFFF" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="PARTNERSHIP CATEGORIES"
            title="Who We Partner With."
            subtitle="ABDSC collaborates with a diverse range of organisations, each bringing unique strengths to build a robust digital talent ecosystem in Anambra State."
            center
          />
        </Reveal>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {partnerCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Grid key={cat.title} item xs={12} sm={6}>
                <Reveal delay={0.08 * idx}>
                  <Box
                    sx={{
                      position: "relative",
                      p: { xs: 4, md: 5 },
                      borderRadius: "20px",
                      background:
                        "linear-gradient(145deg, #FFFFFF 0%, #F4F8FC 100%)",
                      border: "1px solid rgba(3, 38, 74, 0.08)",
                      boxShadow: "0 4px 20px rgba(3, 38, 74, 0.06)",
                      height: "100%",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                      overflow: "hidden",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 20px 44px rgba(3, 38, 74, 0.12)",
                        borderColor: `${cat.accent}55`,
                      },
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: 5,
                        height: "100%",
                        background: `linear-gradient(180deg, ${cat.accent} 0%, ${cat.accent}00 100%)`,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 64,
                        height: 64,
                        borderRadius: "18px",
                        background: `linear-gradient(135deg, ${cat.accent}26 0%, ${cat.accent}0D 100%)`,
                        color: cat.accent,
                        mb: 3.5,
                      }}
                    >
                      <Icon size={32} />
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#03264A",
                        fontSize: { xs: "1.3rem", md: "1.45rem" },
                        mb: 2,
                        lineHeight: 1.25,
                      }}
                    >
                      {cat.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(3, 38, 74, 0.72)",
                        fontSize: { xs: "0.95rem", md: "1rem" },
                        lineHeight: 1.75,
                        mb: 3,
                      }}
                    >
                      {cat.description}
                    </Typography>
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        color: cat.accent,
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      <span>Learn more</span>
                      <ArrowUpRight size={16} />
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
