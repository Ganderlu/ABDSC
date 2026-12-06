import { Box, Typography, type SxProps, type Theme } from "@mui/material";
import { Circle } from "lucide-react";

interface TimelineNodeProps {
  month: string;
  title: string;
  description: string;
  bullet?: string;
  sx?: SxProps<Theme>;
}

export default function TimelineNode({
  month,
  title,
  description,
  bullet,
  sx,
}: TimelineNodeProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        position: "relative",
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
          width: 28,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            borderRadius: "50%",
            bgcolor: "#F7C62F",
            color: "#03264A",
            flexShrink: 0,
            boxShadow: "0 4px 12px rgba(247, 198, 47, 0.35)",
            mt: 0.5,
          }}
        >
          <Circle size={10} fill="#03264A" stroke="#03264A" />
        </Box>
      </Box>
      <Box
        sx={{
          flexGrow: 1,
          pb: 5,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            display: "inline-block",
            bgcolor: "rgba(247, 198, 47, 0.15)",
            color: "#C99A10",
            fontWeight: 700,
            letterSpacing: "0.05em",
            px: 2,
            py: 0.5,
            borderRadius: "8px",
            mb: 1.5,
            fontSize: "0.75rem",
          }}
        >
          {month}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#03264A",
            fontSize: "1.15rem",
            mb: 1,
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
        {bullet && (
          <Box
            sx={{
              mt: 2,
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "#F7C62F",
                mt: 0.75,
                flexShrink: 0,
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: "#03264A",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              {bullet}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
