import {
  Card,
  Box,
  Typography,
  type SxProps,
  type Theme,
} from "@mui/material";
import type { ElementType } from "react";

interface StepCardProps {
  number: string | number;
  icon: ElementType;
  title: string;
  description: string;
  sx?: SxProps<Theme>;
}

export default function StepCard({
  number,
  icon: Icon,
  title,
  description,
  sx,
}: StepCardProps) {
  return (
    <Card
      sx={{
        borderRadius: "16px",
        border: "1px solid rgba(3, 38, 74, 0.08)",
        bgcolor: "#FFFFFF",
        p: 4,
        height: "100%",
        position: "relative",
        boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
        ...sx,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -14,
          left: 28,
          width: 36,
          height: 36,
          borderRadius: "50%",
          bgcolor: "#F7C62F",
          color: "#03264A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: "1rem",
          boxShadow: "0 4px 12px rgba(247, 198, 47, 0.4)",
        }}
      >
        {number}
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 60,
          height: 60,
          borderRadius: "16px",
          bgcolor: "rgba(6, 43, 85, 0.06)",
          color: "#03264A",
          mt: 2,
          mb: 3,
        }}
      >
        <Icon size={30} />
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          color: "#03264A",
          fontSize: "1.2rem",
          mb: 1.5,
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "rgba(3, 38, 74, 0.7)",
          lineHeight: 1.7,
          fontSize: "0.95rem",
        }}
      >
        {description}
      </Typography>
    </Card>
  );
}
