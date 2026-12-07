"use client";

import { Box, Grid, Stack, Typography, Link as MuiLink } from "@mui/material";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import { navLinks } from "@/data/sections";

const forSchoolsLinks = [
  { label: "Register Your School", href: "/register-your-school" },
  { label: "School Resources", href: "/how-it-works" },
  { label: "Programme Guide", href: "/digital-tracks" },
  { label: "FAQs", href: "/faq" },
];

const forPartnersLinks = [
  { label: "Become a Partner", href: "/#partners" },
  { label: "Sponsorship", href: "/#partners" },
  { label: "Partnership Opportunities", href: "/how-it-works" },
  { label: "Contact Us", href: "/faq" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, #03264A 0%, #011B38 100%)",
        color: "#fff",
      }}
    >
      <Box
        sx={{
          maxWidth: { xs: "100%", sm: 580, md: 820, lg: 1140, xl: 1440 },
          width: "100%",
          mx: "auto",
          px: { xs: 2, md: 3, lg: 4 },
          pt: { xs: 8, md: 11 },
          pb: { xs: 4, md: 5 },
        }}
      >
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ mb: { xs: 8, md: 10 } }}>
          <Grid item xs={12} md={4} lg={3}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 3,
              }}
            >
              <Image
                src="/abdscss.png"
                alt="ABDSC Logo"
                width={210}
                height={72}
                style={{
                  display: "block",
                  width: "auto",
                  height: "auto",
                  maxHeight: 60,
                  filter: "brightness(1.5) saturate(1.1)",
                }}
              />
            </Box>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 14.5,
                lineHeight: 1.8,
                mb: 3.5,
                maxWidth: 360,
              }}
            >
              Discovering, Training and Empowering the next generation of digital
              talents in Anambra State.
            </Typography>

            <Stack direction="row" spacing={1.25}>
              {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, idx) => (
                <MuiLink
                  key={idx}
                  href="#"
                  underline="none"
                  aria-label="social link"
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.75)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: "rgba(247,198,47,0.16)",
                      color: "#F7C62F",
                      borderColor: "rgba(247,198,47,0.35)",
                    },
                  }}
                >
                  <Icon size={16} />
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} sm={4} md={4} lg={2}>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 15,
                color: "#fff",
                mb: 3,
                letterSpacing: "0.02em",
              }}
            >
              Quick Links
            </Typography>
            <Stack spacing={1.75}>
              {navLinks.map((l) => (
                <MuiLink
                  key={l.href}
                  href={l.href}
                  underline="none"
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    fontSize: 14,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#F7C62F",
                      transform: "translateX(2px)",
                    },
                  }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} sm={4} md={4} lg={3}>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 15,
                color: "#fff",
                mb: 3,
                letterSpacing: "0.02em",
              }}
            >
              For Schools
            </Typography>
            <Stack spacing={1.75}>
              {forSchoolsLinks.map((l) => (
                <MuiLink
                  key={l.label}
                  href={l.href}
                  underline="none"
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    fontSize: 14,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#F7C62F",
                      transform: "translateX(2px)",
                    },
                  }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Stack>

            <Box sx={{ display: { xs: "block", lg: "none" }, height: 36 }} />

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 15,
                color: "#fff",
                mb: 3,
                letterSpacing: "0.02em",
              }}
            >
              For Partners
            </Typography>
            <Stack spacing={1.75}>
              {forPartnersLinks.map((l) => (
                <MuiLink
                  key={l.label}
                  href={l.href}
                  underline="none"
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    fontSize: 14,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#F7C62F",
                      transform: "translateX(2px)",
                    },
                  }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={12} md={4} lg={4}>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 15,
                color: "#fff",
                mb: 3,
                letterSpacing: "0.02em",
              }}
            >
              Contact Us
            </Typography>
            <Stack spacing={2.25}>
              <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    background: "rgba(247,198,47,0.14)",
                    color: "#F7C62F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={16} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 13.5,
                      mb: 0.5,
                    }}
                  >
                    Email
                  </Typography>
                  <Typography
                    sx={{ color: "rgba(255,255,255,0.72)", fontSize: 13.5 }}
                  >
                    info@abdschallenge.ng
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    background: "rgba(247,198,47,0.14)",
                    color: "#F7C62F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={16} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 13.5,
                      mb: 0.5,
                    }}
                  >
                    Call
                  </Typography>
                  <Typography
                    sx={{ color: "rgba(255,255,255,0.72)", fontSize: 13.5 }}
                  >
                    +234 XXX XXX XXXX
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    background: "rgba(247,198,47,0.14)",
                    color: "#F7C62F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={16} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 13.5,
                      mb: 0.5,
                    }}
                  >
                    Office
                  </Typography>
                  <Typography
                    sx={{ color: "rgba(255,255,255,0.72)", fontSize: 13.5 }}
                  >
                    Anambra State, Nigeria
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Box
          sx={{
            pt: 3.5,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 13,
            }}
          >
            © 2026 Anambra Best Digital Student Challenge. All rights reserved.
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 12.5,
            }}
          >
            Designed for a brighter digital future.
          </Typography>
        </Box>
      </Box>
    </footer>
  );
}

