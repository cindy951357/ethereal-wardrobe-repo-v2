"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Box, Button, CssBaseline, Paper, ThemeProvider, Typography, createTheme } from "@mui/material";
import { WardrobeProvider, useWardrobe } from "@/context/WardrobeContext";
import Header from "@/components/Header";
import CalendarPage from "@/components/CalendarPage";
import { ItemEditorPage, ItemsPage } from "@/components/ItemsPages";
import { OutfitEditorPage, OutfitsPage } from "@/components/OutfitPages";
import { OotdEditorPage, OotdPage } from "@/components/OotdPages";
import TagsPage from "@/components/TagsPage";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#faeff0", dark: "#eadbdd", contrastText: "#2f222e" },
    secondary: { main: "#fef3f4", contrastText: "#2f222e" },
    background: { default: "#f9f9f9", paper: "#ffffff" },
    text: { primary: "#2f222e", secondary: "#827b7b" },
    success: { main: "#6f8a78" },
    warning: { main: "#d6a72c", contrastText: "#4f3c0d" },
    error: { main: "#ad6875" },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: "var(--font-sans)",
    h1: { fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "clamp(2.35rem, 5vw, 4.75rem)", letterSpacing: "-.045em", lineHeight: 1.04 },
    h4: { fontFamily: "var(--font-serif)" },
    h5: { fontFamily: "var(--font-serif)" },
    h6: { fontWeight: 500 },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: ".01em" },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 3, boxShadow: "none", paddingInline: 18 }, contained: { boxShadow: "0 10px 24px rgba(83,65,71,.1)" } } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 3 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiChip: { styleOverrides: { root: { backgroundColor: "#fef3f4", color: "#827b7b" } } },
    MuiToggleButton: { styleOverrides: { root: { textTransform: "none", borderColor: "#eeeded", color: "#827b7b", paddingInline: 18, "&.Mui-selected": { backgroundColor: "#faeff0", color: "#2f222e" } } } },
  },
});

export default function WardrobeApp() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WardrobeProvider><AppContent /></WardrobeProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const router = useRouter();
  const rawPath = usePathname() || "/";
  const path = rawPath.length > 1 ? rawPath.replace(/\/$/, "") : rawPath;
  const { hydrated, t } = useWardrobe();
  const [leaving, setLeaving] = useState(false);

  const navigate = useMemo(() => (to: string) => {
    if (to === path) return;
    setLeaving(true);
    window.setTimeout(() => router.push(to), 170);
  }, [path, router]);

  useEffect(() => setLeaving(false), [path]);

  useEffect(() => {
    const burst = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest(".MuiButton-containedPrimary") : null;
      if (!target || target.hasAttribute("disabled")) return;

      const rect = target.getBoundingClientRect();
      const particles = document.createElement("span");
      particles.className = "cta-particle-burst";
      particles.setAttribute("aria-hidden", "true");
      particles.style.left = `${event.clientX || rect.left + rect.width / 2}px`;
      particles.style.top = `${event.clientY || rect.top + rect.height / 2}px`;

      Array.from({ length: 24 }, (_, index) => {
        const particle = document.createElement("i");
        const angle = (index / 24) * Math.PI * 2;
        const distance = 55 + (index % 6) * 11;
        particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
        particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
        particle.style.setProperty("--particle-size", `${4.5 + (index % 4) * 1.5}px`);
        particle.style.setProperty("--particle-delay", `${(index % 5) * 14}ms`);
        particles.appendChild(particle);
      });

      document.body.appendChild(particles);
      window.setTimeout(() => particles.remove(), 1250);
    };

    document.addEventListener("click", burst);
    return () => document.removeEventListener("click", burst);
  }, []);

  if (!hydrated) return <Box className="loading-screen"><Box className="loading-orb" /><Typography>atelier an</Typography></Box>;

  return (
    <Box className="app-root">
      <Header path={path} navigate={navigate} />
      <main className={`page-transition ${leaving ? "leaving" : "entering"}`} key={path}>
        <RouteView path={path} navigate={navigate} t={t} />
      </main>
      <footer className="site-footer"><span>atelier an · wardrobe studio</span><span>local-first / private by design</span></footer>
    </Box>
  );
}

function RouteView({ path, navigate, t }: { path: string; navigate: (path: string) => void; t: (key: string) => string }) {
  if (path === "/") return <CalendarPage navigate={navigate} />;
  if (path === "/view-items") return <ItemsPage navigate={navigate} />;
  if (path === "/add-item") return <ItemEditorPage navigate={navigate} />;
  if (path.startsWith("/edit-item/")) return <ItemEditorPage id={decodeURIComponent(path.split("/").pop() ?? "")} navigate={navigate} />;
  if (path === "/view-outfits") return <OutfitsPage navigate={navigate} />;
  if (path === "/add-outfit") return <OutfitEditorPage navigate={navigate} />;
  if (path.startsWith("/edit-outfit/")) return <OutfitEditorPage id={decodeURIComponent(path.split("/").pop() ?? "")} navigate={navigate} />;
  if (path === "/view-ootd") return <OotdPage navigate={navigate} />;
  if (path === "/add-ootd") return <OotdEditorPage navigate={navigate} />;
  if (path === "/tags") return <TagsPage />;
  return <Paper className="empty-state route-empty"><Typography variant="h4">{t("routeNotFound")}</Typography><Button onClick={() => navigate("/")}>{t("backHome")}</Button></Paper>;
}
