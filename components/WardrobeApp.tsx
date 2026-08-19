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
    primary: { main: "#f0aed2", dark: "#815369", contrastText: "#fff" },
    secondary: { main: "#c4a5b1" },
    background: { default: "#fff7fb", paper: "#fffafd" },
    text: { primary: "#75394d", secondary: "#807176" },
    success: { main: "#6f8a78" },
    error: { main: "#a66f73" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, serif', fontWeight: 400, fontSize: "clamp(2.35rem, 5vw, 4.75rem)", letterSpacing: "-.045em", lineHeight: 1.04 },
    h4: { fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, serif' },
    h5: { fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, serif' },
    h6: { fontWeight: 500 },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: ".01em" },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 11, boxShadow: "none", paddingInline: 18 }, contained: { boxShadow: "0 10px 24px rgba(142,86,113,.18)" } } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 11 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiChip: { styleOverrides: { root: { backgroundColor: "#f7e5ee", color: "#815369" } } },
    MuiToggleButton: { styleOverrides: { root: { textTransform: "none", borderColor: "#ead3df", color: "#8b6275", paddingInline: 18, "&.Mui-selected": { backgroundColor: "#f6dce8", color: "#75394d" } } } },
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
  if (path.startsWith("/edit-ootd/")) return <OotdEditorPage id={decodeURIComponent(path.split("/").pop() ?? "")} navigate={navigate} />;
  if (path === "/tags") return <TagsPage />;
  return <Paper className="empty-state route-empty"><Typography variant="h4">{t("routeNotFound")}</Typography><Button onClick={() => navigate("/")}>{t("backHome")}</Button></Paper>;
}
