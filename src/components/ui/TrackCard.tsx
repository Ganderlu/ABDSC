import {
  Card,
  Box,
  Typography,
  IconButton,
  type SxProps,
  type Theme,
} from "@mui/material";
import { ChevronRight } from "lucide-react";
import type { ElementType } from "react";

interface TrackCardProps {
  icon: ElementType;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  sx?: SxProps<Theme>;
}

export default function TrackCard({
  icon: Icon,
  title,
  subtitle,
  onClick,
  sx,
}: TrackCardProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        borderRadius: "16px",
        border: "1px solid rgba(3, 38, 74, 0.08)",
        bgcolor: "#FFFFFF",
        p: 3,
        display: "flex",
        alignItems: "center",
        gap: 3,
        cursor: onClick ? "pointer" : "default",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: "0 2px 12px rgba(3, 38, 74, 0.04)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 28px rgba(3, 38, 74, 0.10)",
        },
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          width: 52,
          height: 52,
          borderRadius: "14px",
          bgcolor: "rgba(6, 43, 85, 0.08)",
          color: "#03264A",
        }}
      >
        <Icon size={24} />
      </Box>
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            color: "#03264A",
            fontSize: "1.05rem",
            mb: subtitle ? 0.5 : 0,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body2"
            sx={{
              color: "rgba(3, 38, 74, 0.65)",
              fontSize: "0.9rem",
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
      <IconButton
        size="small"
        sx={{
          color: "#03264A",
          bgcolor: "rgba(3, 38, 74, 0.06)",
          "&:hover": {
            bgcolor: "rgba(3, 38, 74, 0.12)",
          },
        }}
      >
        <ChevronRight size={20} />
      </IconButton>
    </Card>
  );
}
