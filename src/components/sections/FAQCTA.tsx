"use client";

import { Box, Grid, Typography } from "@mui/material";
import { Map } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Reveal from "@/components/ui/Reveal";
import { faqCtaImage } from "@/data/images";

export default function FAQCTA() {
  return (
    <section id="register" style={{ background: "#F4F8FC" }}>
      <SectionContainer
        sx={{
          py: { xs: 2, md: 4, lg: 6 },
        }}
      >
        <Box
          sx={{
            position: "relative",
            borderRadius: { xs: 3, md: 4 },
            overflow: "hidden",
            background:
              "linear-gradient(115deg, #03264A 0%, #062B55 55%, #05315E 100%)",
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
                  "linear-gradient(90deg, rgba(3,38,74,0.98) 0%, rgba(3,38,74,0.9) 30%, rgba(6,43,85,0.72) 58%, rgba(6,43,85,0.4) 100%)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(55% 55% at 90% 22%, rgba(18,184,232,0.18) 0%, transparent 62%), radial-gradient(45% 45% at 8% 92%, rgba(247,198,47,0.16) 0%, transparent 62%)",
              },
            }}
          >
            <Box
              component="img"
              src={faqCtaImage}
              alt="Nigerian secondary-school student with laptop"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: { xs: "none", md: "block" },
              }}
            />
          </Box>

          <Box
            sx={{
              position: "absolute",
              right: { md: 40, lg: 80, xl: 110 },
              top: { md: 36, lg: 50 },
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
              opacity: 0.22,
              color: "#fff",
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            <Map size={160} strokeWidth={1.2} />
          </Box>

          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              px: { xs: 4, sm: 6, md: 8, lg: 10 },
              py: { xs: 7, sm: 9, md: 11, lg: 12 },
            }}
          >
            <Grid
              container
              spacing={{ xs: 6, md: 8 }}
              alignItems="center"
              direction={{ xs: "column", md: "row" }}
            >
              <Grid item xs={12} md={7}>
                <Reveal>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.72)",
                      fontWeight: 800,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontSize: { xs: 11, md: 12.5 },
                      mb: 2.5,
                    }}
                  >
                    READY TO GET STARTED?
                  </Typography>
                </Reveal>

                <Reveal delay={0.08}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#fff",
                      fontSize: {
                        xs: "2rem",
                        sm: "2.6rem",
                        md: "3.2rem",
                      },
                      lineHeight: 1.08,
                      mb: 3,
                      maxWidth: 560,
                      "& .accent": { color: "#F7C62F" },
                    }}
                  >
                    Your School. <span className="accent">Their Potential.</span>
                  </Typography>
                </Reveal>

                <Reveal delay={0.16}>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.82)",
                      lineHeight: 1.8,
                      fontSize: { xs: 16, md: 17.5 },
                      maxWidth: 500,
                      mb: 5,
                    }}
                  >
                    Join the ABDSC movement and give your students the skills,
                    mentorship and opportunities they need to succeed.
                  </Typography>
                </Reveal>

                <Reveal delay={0.24}>
                  <PrimaryButton showArrow size="large" href="#register">
                    Register Your School
                  </PrimaryButton>
                </Reveal>
              </Grid>

              <Grid item xs={12} md={5}>
                <Reveal delay={0.18}>
                  <Box
                    sx={{
                      display: { xs: "block", md: "none" },
                      position: "relative",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: "0 24px 60px rgba(3, 38, 74, 0.55)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Box
                      component="img"
                      src={faqCtaImage}
                      alt="Nigerian secondary-school student with laptop"
                      sx={{
                        width: "100%",
                        height: { xs: 280, sm: 340 },
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(3,38,74,0) 55%, rgba(3,38,74,0.4) 100%)",
                      }}
                    />
                  </Box>
                </Reveal>

                <Reveal delay={0.2}>
                  <Box
                    sx={{
                      position: "relative",
                      display: { xs: "none", md: "block" },
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        right: { md: 0, lg: -10 },
                        top: { md: -20, lg: -40 },
                        textAlign: "right",
                      }}
                    >
                      {[
                        { text: "Digital Skills", color: "#fff" },
                        { text: "Real Opportunities", color: "#fff" },
                        { text: "A Greater Anambra", color: "#F7C62F" },
                      ].map((item, i) => (
                        <Typography
                          key={item.text}
                          sx={{
                            fontWeight: 700,
                            fontSize: { md: 22, lg: 26, xl: 30 },
                            lineHeight: 1.22,
                            color: item.color,
                            fontStyle: "italic",
                            textShadow: "0 8px 26px rgba(3,38,74,0.55)",
                            mb: i === 2 ? 0 : 0.5,
                          }}
                        >
                          {item.text}
                        </Typography>
                      ))}
                      <Box
                        sx={{
                          mt: 2,
                          display: "flex",
                          justifyContent: "flex-end",
                        }}
                      >
                        <Box
                          sx={{
                            width: { md: 140, lg: 170 },
                            height: 6,
                            borderRadius: 3,
                            background:
                              "linear-gradient(90deg, transparent 0%, #F7C62F 40%, #F7C62F 100%)",
                            transform: "skewX(-8deg)",
                            opacity: 0.85,
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Reveal>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </SectionContainer>
    </section>
  );
}
