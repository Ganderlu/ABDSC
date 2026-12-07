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
          sm: 580,
          md: 820,
          lg: 1140,
          xl: 1440,
        },
        width: "100%",
        mx: "auto",
        px: {
          xs: 2,
          md: 3,
          lg: 4,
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
