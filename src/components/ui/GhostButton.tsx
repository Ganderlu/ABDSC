import { Button, type SxProps, type Theme, type ButtonProps } from "@mui/material";
import type { ReactNode, ElementType } from "react";

interface GhostButtonProps extends ButtonProps {
  children: ReactNode;
  icon?: ElementType;
  iconPosition?: "start" | "end";
  sx?: SxProps<Theme>;
}

export default function GhostButton({
  children,
  icon: Icon,
  iconPosition = "end",
  sx,
  ...props
}: GhostButtonProps) {
  return (
    <Button
      variant="text"
      startIcon={
        Icon && iconPosition === "start" ? <Icon size={18} /> : undefined
      }
      endIcon={
        Icon && iconPosition === "end" ? <Icon size={18} /> : undefined
      }
      sx={{
        color: "#03264A",
        fontWeight: 600,
        px: 2,
        py: 1.25,
        borderRadius: "14px",
        textTransform: "none",
        fontSize: "0.95rem",
        "&:hover": {
          bgcolor: "rgba(3, 38, 74, 0.06)",
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
