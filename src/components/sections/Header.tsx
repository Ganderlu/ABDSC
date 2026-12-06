"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  Stack,
  Link as MuiLink,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import PrimaryButton from "@/components/ui/PrimaryButton";

interface NavItem {
  label: string;
  href: string;
  activeKey: "home" | "about" | "how" | "tracks" | "timeline" | "partners" | "faq" | "register";
}

const navLinks: NavItem[] = [
  { label: "Home", href: "/", activeKey: "home" },
  { label: "About", href: "/about", activeKey: "about" },
  { label: "How It Works", href: "/how-it-works", activeKey: "how" },
  { label: "Digital Tracks", href: "/digital-tracks", activeKey: "tracks" },
  { label: "Timeline", href: "/timeline", activeKey: "timeline" },
  { label: "Partners", href: "/#partners", activeKey: "partners" },
  { label: "FAQ", href: "/faq", activeKey: "faq" },
];

interface HeaderProps {
  window?: () => Window;
  activeNavKey?: "home" | "about" | "how" | "tracks" | "timeline" | "partners" | "faq" | "register";
}

export default function Header(props: HeaderProps) {
  const { window: windowProp, activeNavKey = "home" } = props;
  const router = useRouter();
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 24,
    target: windowProp ? windowProp() : undefined,
  });
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClick =
    (href: string) =>
    (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      e.preventDefault();
      setOpen(false);
      if (href.includes("/#")) {
        const [route, hash] = href.split("/#");
        if (route === "" && typeof window !== "undefined") {
          const isHome = window.location.pathname === "/" || window.location.pathname === "";
          if (isHome) {
            const el = document.getElementById(hash);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              return;
            }
          }
        }
        router.push(href);
      } else if (href === "#register") {
        if (typeof window !== "undefined") {
          const isHome = window.location.pathname === "/" || window.location.pathname === "";
          if (isHome) {
            const el = document.getElementById("register");
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              return;
            }
          }
        }
        router.push("/#register");
      } else {
        router.push(href);
      }
    };

  return (
    <AppBar
      component="header"
      elevation={0}
      position="fixed"
      sx={{
        top: 0,
        left: 0,
        width: "100%",
        background: mounted && trigger ? "#03264AF0" : "#03264A",
        backdropFilter: "blur(14px)",
        borderBottom: { xs: "1px solid rgba(255,255,255,0.06)", md: "none" },
        boxShadow: mounted && trigger ? "0 8px 28px rgba(3, 38, 74, 0.25)" : "none",
        transition: "all 0.3s ease",
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
        <Toolbar
          disableGutters
          sx={{
            maxWidth: { xs: "100%", sm: 580, md: 820, lg: 1140, xl: 1440 },
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 3, lg: 4 },
            py: 2,
            minHeight: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1, md: 2 },
          }}
        >
          <MuiLink
            href="/"
            onClick={handleClick("/")}
            underline="none"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              flexShrink: 0,
              transition: "opacity 0.2s ease",
              "&:hover": { opacity: 0.92 },
            }}
            aria-label="ABDSC Home"
          >
            <Image
              src="/abdscss.png"
              alt="ABDSC Logo"
              width={182}
              height={62}
              style={{
                display: "block",
                width: "auto",
                height: "auto",
                maxHeight: 50,
                filter: "brightness(1.5) saturate(1.1)",
              }}
              priority
            />
          </MuiLink>

          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{ display: { xs: "none", md: "flex" }, mx: "auto" }}
          >
            {navLinks.map((item) => {
              const isActive = item.activeKey === activeNavKey;
              return (
                <MuiLink
                  key={item.href}
                  href={item.href}
                  onClick={handleClick(item.href)}
                  underline="none"
                  aria-current={isActive ? "page" : undefined}
                  sx={{
                    position: "relative",
                    px: 2,
                    py: 1.2,
                    borderRadius: 2,
                    color: "rgba(255,255,255,0.85)",
                    fontWeight: 500,
                    fontSize: 14,
                    whiteSpace: "nowrap",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#fff",
                      background: "rgba(255,255,255,0.06)",
                    },
                    "&::after": isActive
                      ? {
                          content: '""',
                          position: "absolute",
                          bottom: -2,
                          left: 16,
                          right: 16,
                          height: 2,
                          borderRadius: 2,
                          bgcolor: "#F7C62F",
                        }
                      : undefined,
                  }}
                >
                  {item.label}
                </MuiLink>
              );
            })}
          </Stack>

          <Box sx={{ display: { xs: "none", md: "inline-flex" }, flexShrink: 0 }}>
            <PrimaryButton
              showArrow
              href="/register-your-school"
              onClick={handleClick("/register-your-school")}
              component="a"
              sx={{ px: 3, py: 1.25, fontSize: 14, borderRadius: 14 }}
            >
              Register Your School
            </PrimaryButton>
          </Box>

          <IconButton
            onClick={() => setOpen(true)}
            sx={{
              display: { xs: "inline-flex", md: "none" },
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.16)",
              ml: 1,
            }}
            aria-label="Open menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>

        <Drawer
          anchor="right"
          open={open}
          onClose={() => setOpen(false)}
          PaperProps={{
            sx: {
              width: { xs: "86%", sm: 360 },
              background: "linear-gradient(180deg, #03264A 0%, #062B55 100%)",
              color: "#fff",
              px: 3,
              py: 3,
              borderTopLeftRadius: 24,
              borderBottomLeftRadius: 24,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Image
                src="/abdscss.png"
                alt="ABDSC Logo"
                width={160}
                height={54}
                style={{
                  display: "block",
                  width: "auto",
                  height: "auto",
                  maxHeight: 42,
                  filter: "brightness(1.5) saturate(1.1)",
                }}
              />
            </Box>
            <IconButton
              onClick={() => setOpen(false)}
              sx={{ color: "#fff" }}
              aria-label="Close menu"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <List disablePadding>
            {navLinks.map((item) => {
              const isActive = item.activeKey === activeNavKey;
              return (
                <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    component="a"
                    href={item.href}
                    onClick={handleClick(item.href)}
                    sx={{
                      borderRadius: 2,
                      color: isActive ? "#F7C62F" : "rgba(255,255,255,0.92)",
                      bgcolor: isActive ? "rgba(247,198,47,0.08)" : "transparent",
                      border: isActive ? "1px solid rgba(247,198,47,0.25)" : "1px solid transparent",
                      "&:hover": { background: "rgba(255,255,255,0.08)" },
                    }}
                  >
                    <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
          <Box sx={{ mt: 3 }}>
            <PrimaryButton
              showArrow
              fullWidth
              href="/register-your-school"
              onClick={handleClick("/register-your-school")}
              component="a"
            >
              Register Your School
            </PrimaryButton>
          </Box>
        </Drawer>
    </AppBar>
  );
}
