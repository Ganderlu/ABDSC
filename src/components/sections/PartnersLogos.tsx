"use client";

import { Box, Grid, Typography } from "@mui/material";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { partnerLogos } from "@/data/partners";

export default function PartnersLogos() {
  return (
    <section id="our-partners" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="OUR PARTNERS"
            title="Organisations Powering the Vision."
            subtitle="A growing network of partners committed to nurturing Anambra's digital talent. We are grateful for their continued support."
            center
          />
        </Reveal>

        <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }}>
          {partnerLogos.map((partner, idx) => (
            <Grid
              key={partner.name}
              item
              xs={6}
              sm={4}
              md={3}
              lg={3}
            >
              <Reveal delay={0.03 * idx}>
                <Box
                  sx={{
                    height: "100%",
                    minHeight: 110,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: "16px",
                    background: "#FFFFFF",
                    border: "1px solid rgba(3, 38, 74, 0.08)",
                    boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 12px 28px rgba(3, 38, 74, 0.10)",
                      borderColor: "rgba(247, 198, 47, 0.35)",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#03264A",
                      fontSize: { xs: "0.82rem", sm: "0.92rem", md: "0.98rem" },
                      lineHeight: 1.25,
                      mb: 0.75,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {partner.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      px: 1.5,
                      py: 0.4,
                      borderRadius: "20px",
                      background: "rgba(11, 92, 173, 0.08)",
                      color: "#0B5CAD",
                    }}
                  >
                    {partner.tag}
                  </Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </SectionContainer>
    </section>
  );
}
