import {
  Card,
  Box,
  Typography,
  type SxProps,
  type Theme,
} from "@mui/material";
import { Check } from "lucide-react";
import type { ElementType, ReactNode } from "react";

interface AudienceCardProps {
  icon: ElementType;
  title: string;
  bullets: string[];
  cta?: ReactNode;
  sx?: SxProps<Theme>;
}

export default function AudienceCard({
  icon: Icon,
  title,
  bullets,
  cta,
  sx,
}: AudienceCardProps) {
  return (
    <Card
      sx={{
        borderRadius: "20px",
        border: "1px solid rgba(3, 38, 74, 0.08)",
        bgcolor: "#FFFFFF",
        p: 5,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 4px 20px rgba(3, 38, 74, 0.06)",
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 68,
          height: 68,
          borderRadius: "18px",
          bgcolor: "linear-gradient(135deg, rgba(247, 198, 47, 0.18) 0%, rgba(247, 198, 47, 0.08) 100%)",
          color: "#C99A10",
          mb: 3.5,
        }}
      >
        <Icon size={34} />
      </Box>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 800,
          color: "#03264A",
          fontSize: {
            xs: "1.3rem",
            md: "1.45rem",
          },
          mb: 3,
          lineHeight: 1.25,
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          flexGrow: 1,
          mb: cta ? 4 : 0,
        }}
      >
        {bullets.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 22,
                height: 22,
                borderRadius: "50%",
                bgcolor: "rgba(247, 198, 47, 0.18)",
                color: "#C99A10",
                flexShrink: 0,
                mt: 0.25,
              }}
            >
              <Check size={14} strokeWidth={3} />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(3, 38, 74, 0.8)",
                lineHeight: 1.6,
                fontSize: "0.95rem",
              }}
            >
              {item}
            </Typography>
          </Box>
        ))}
      </Box>
      {cta && <Box sx={{ mt: "auto" }}>{cta}</Box>}
    </Card>
  );
}
