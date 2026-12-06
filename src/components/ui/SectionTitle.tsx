import { Box, Typography, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  sx?: SxProps<Theme>;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = false,
  sx,
}: SectionTitleProps) {
  return (
    <Box
      sx={{
        textAlign: center ? "center" : "left",
        mb: {
          xs: 6,
          md: 8,
        },
        mx: center ? "auto" : 0,
        maxWidth: center ? 720 : "none",
        ...sx,
      }}
    >
      <Typography
        variant="overline"
        sx={{
          display: "inline-block",
          bgcolor: "rgba(247, 198, 47, 0.14)",
          color: "#C99A10",
          fontWeight: 800,
          letterSpacing: "0.1em",
          px: 2.5,
          py: 0.75,
          borderRadius: "10px",
          mb: 2.5,
          fontSize: "0.75rem",
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          color: "#03264A",
          fontSize: {
            xs: "2rem",
            sm: "2.5rem",
            md: "3rem",
          },
          lineHeight: 1.15,
          mb: subtitle ? 2.5 : 0,
          "& .accent": {
            color: "#F7C62F",
          },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: "rgba(3, 38, 74, 0.72)",
            fontSize: {
              xs: "1rem",
              md: "1.1rem",
            },
            lineHeight: 1.75,
            mx: center ? "auto" : 0,
            maxWidth: 620,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
