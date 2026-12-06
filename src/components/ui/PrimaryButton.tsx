import { Button, type SxProps, type Theme, type ButtonProps } from "@mui/material";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface PrimaryButtonProps extends ButtonProps {
  children: ReactNode;
  showArrow?: boolean;
  sx?: SxProps<Theme>;
}

export default function PrimaryButton({
  children,
  showArrow = false,
  sx,
  ...props
}: PrimaryButtonProps) {
  return (
    <Button
      variant="contained"
      endIcon={showArrow ? <ArrowRight size={18} /> : undefined}
      sx={{
        bgcolor: "#F7C62F",
        color: "#03264A",
        fontWeight: 700,
        px: 4,
        py: 1.75,
        borderRadius: "14px",
        textTransform: "none",
        fontSize: "1rem",
        boxShadow: "0 4px 14px rgba(247, 198, 47, 0.35)",
        "&:hover": {
          bgcolor: "#E0B020",
          boxShadow: "0 6px 20px rgba(247, 198, 47, 0.45)",
        },
        "&:active": {
          bgcolor: "#C99A10",
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
