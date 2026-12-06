import { Button, type SxProps, type Theme, type ButtonProps } from "@mui/material";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface SecondaryButtonProps extends ButtonProps {
  children: ReactNode;
  transparent?: boolean;
  showArrow?: boolean;
  sx?: SxProps<Theme>;
}

export default function SecondaryButton({
  children,
  transparent = false,
  showArrow = false,
  sx,
  ...props
}: SecondaryButtonProps) {
  return (
    <Button
      variant="outlined"
      endIcon={showArrow ? <ArrowRight size={18} /> : undefined}
      sx={{
        bgcolor: transparent ? "transparent" : "#FFFFFF",
        color: "#03264A",
        borderColor: "#03264A",
        borderWidth: 2,
        fontWeight: 700,
        px: 4,
        py: 1.75,
        borderRadius: "14px",
        textTransform: "none",
        fontSize: "1rem",
        "&:hover": {
          bgcolor: "#03264A",
          color: "#FFFFFF",
          borderColor: "#03264A",
          borderWidth: 2,
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
