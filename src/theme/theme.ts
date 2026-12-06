"use client";

import { createTheme } from "@mui/material/styles";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  palette: {
    primary: {
      main: "#062B55",
      dark: "#03264A",
      light: "#0B5CAD",
    },
    secondary: {
      main: "#F7C62F",
    },
    info: {
      main: "#12B8E8",
    },
    background: {
      default: "#F4F8FC",
    },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
  },
  shape: {
    borderRadius: 16,
  },
});

export default theme;
