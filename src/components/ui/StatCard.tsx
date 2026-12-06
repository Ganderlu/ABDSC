import { Card, Box, Typography, type SxProps, type Theme } from "@mui/material";
import type { ReactNode, ElementType } from "react";

interface StatCardProps {
  icon: ElementType;
  value: string;
  label: string;
  sx?: SxProps<Theme>;
}

export default function StatCard({
  icon: Icon,
  value,
  label,
  sx,
}: StatCardProps) {
  return (
    <Card
      sx={{
        borderRadius: "16px",
        border: "1px solid rgba(3, 38, 74, 0.08)",
        bgcolor: "#FFFFFF",
        p: 4,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 12px 32px rgba(3, 38, 74, 0.12)",
        },
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 56,
          height: 56,
          borderRadius: "14px",
          bgcolor: "rgba(247, 198, 47, 0.12)",
          color: "#F7C62F",
          mb: 3,
        }}
      >
        <Icon size={28} />
      </Box>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 800,
          color: "#03264A",
          fontSize: {
            xs: "2rem",
            md: "2.5rem",
          },
          lineHeight: 1.1,
          mb: 1,
        }}
      >
        {value}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "rgba(3, 38, 74, 0.7)",
          fontWeight: 500,
        }}
      >
        {label}
      </Typography>
    </Card>
  );
}
