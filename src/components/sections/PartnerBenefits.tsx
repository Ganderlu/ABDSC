"use client";

import { Box, Grid, Typography } from "@mui/material";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { partnerBenefits } from "@/data/partners";

export default function PartnerBenefits() {
  return (
    <section id="partner-benefits" style={{ background: "#FFFFFF" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="WHY PARTNER WITH US"
            title="Benefits That Create Real Value."
            subtitle="Partnering with ABDSC goes beyond sponsorship. Our partners gain access to talent, visibility and meaningful, measurable social impact across Anambra State."
            center
          />
        </Reveal>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {partnerBenefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <Grid key={benefit.title} item xs={12} sm={6} lg={4}>
                <Reveal delay={0.06 * idx}>
                  <Box
                    sx={{
                      p: { xs: 4, md: 4.5 },
                      borderRadius: "20px",
                      background:
                        "linear-gradient(145deg, #FFFFFF 0%, #F4F8FC 100%)",
                      border: "1px solid rgba(3, 38, 74, 0.08)",
                      boxShadow: "0 4px 20px rgba(3, 38, 74, 0.06)",
                      height: "100%",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 16px 36px rgba(3, 38, 74, 0.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                          "linear-gradient(135deg, rgba(247, 198, 47, 0.18) 0%, rgba(247, 198, 47, 0.06) 100%)",
                        color: "#C99A10",
                        mb: 3,
                      }}
                    >
                      <Icon size={28} />
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: "#03264A",
                        fontSize: { xs: "1.2rem", md: "1.3rem" },
                        mb: 1.75,
                        lineHeight: 1.25,
                      }}
                    >
                      {benefit.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "rgba(3, 38, 74, 0.72)",
                        fontSize: { xs: "0.95rem", md: "1rem" },
                        lineHeight: 1.75,
                      }}
                    >
                      {benefit.description}
                    </Typography>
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
