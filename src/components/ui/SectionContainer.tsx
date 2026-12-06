import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export default function SectionContainer({
  children,
  sx,
}: SectionContainerProps) {
  return (
    <Box
      sx={{
        maxWidth: {
          xs: "100%",
          sm: 540,
          md: 720,
          lg: 960,
          xl: 1200,
        },
        width: "100%",
        mx: "auto",
        px: {
          xs: 3,
          md: 4,
        },
        py: {
          xs: 10,
          md: 14,
        },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
