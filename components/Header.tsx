"use client";

import { useState } from "react";
import {
  AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText,
  Menu, MenuItem, Stack, Toolbar, Tooltip, Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import { languageLabels } from "@/lib/i18n";
import type { Language } from "@/lib/types";
import { useWardrobe } from "@/context/WardrobeContext";
import ConfirmDialog from "@/components/ConfirmDialog";

const nav = [
  { key: "calendar", path: "/", icon: <CalendarMonthOutlinedIcon /> },
  { key: "items", path: "/view-items", icon: <CheckroomOutlinedIcon /> },
  { key: "outfits", path: "/view-outfits", icon: <GridViewRoundedIcon /> },
  { key: "ootd", path: "/view-ootd", icon: <EventAvailableOutlinedIcon /> },
  { key: "tags", path: "/tags", icon: <SellOutlinedIcon /> },
];

export default function Header({ path, navigate }: { path: string; navigate: (path: string) => void }) {
  const { language, setLanguage, t, resetDemo, notify } = useWardrobe();
  const [drawer, setDrawer] = useState(false);
  const [languageAnchor, setLanguageAnchor] = useState<null | HTMLElement>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const go = (to: string) => { setDrawer(false); navigate(to); };
  const isActive = (target: string) => target === "/" ? path === "/" : path.startsWith(target.replace("view-", "")) || path === target;

  return (
    <>
      <AppBar position="sticky" elevation={0} color="transparent" className="site-header">
        <Toolbar className="header-toolbar">
          <IconButton className="mobile-menu-button" aria-label={t("menu")} onClick={() => setDrawer(true)}><MenuRoundedIcon /></IconButton>
          <Box className="wordmark" onClick={() => go("/")} role="link" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && go("/")}>
            <span className="wordmark-mark">a.</span>
            <span>atelier an</span>
          </Box>
          <Stack className="desktop-nav" direction="row" spacing={0.25}>
            {nav.map((entry) => (
              <Button key={entry.key} className={isActive(entry.path) ? "active" : ""} color="inherit" onClick={() => go(entry.path)}>{t(entry.key)}</Button>
            ))}
          </Stack>
          <Box sx={{ flex: 1 }} />
          <Tooltip title={t("language")}>
            <IconButton className="globe-button" aria-label={t("language")} onClick={(event) => setLanguageAnchor(event.currentTarget)}><PublicRoundedIcon fontSize="small" /></IconButton>
          </Tooltip>
          <Button className="header-cta" startIcon={<AddRoundedIcon />} variant="contained" onClick={() => go("/add-outfit")}>{t("addOutfit")}</Button>
        </Toolbar>
      </AppBar>

      <Menu anchorEl={languageAnchor} open={Boolean(languageAnchor)} onClose={() => setLanguageAnchor(null)} PaperProps={{ sx: { borderRadius: 1, mt: 1, minWidth: 150 } }}>
        {(Object.keys(languageLabels) as Language[]).map((code) => (
          <MenuItem selected={code === language} key={code} onClick={() => { setLanguage(code); setLanguageAnchor(null); }}>{languageLabels[code]}</MenuItem>
        ))}
      </Menu>

      <Drawer open={drawer} onClose={() => setDrawer(false)} PaperProps={{ sx: { width: 294, bgcolor: "#fefefe", p: 2 } }}>
        <Box className="drawer-wordmark"><span className="wordmark-mark">a.</span> atelier an</Box>
        <Typography variant="caption" sx={{ color: "text.secondary", px: 2, pb: 2 }}>{itemsCopy(language, "A quiet wardrobe studio")}</Typography>
        <List>
          {nav.map((entry) => (
            <ListItemButton selected={isActive(entry.path)} key={entry.key} onClick={() => go(entry.path)} sx={{ borderRadius: 1, mb: .5 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>{entry.icon}</ListItemIcon><ListItemText primary={t(entry.key)} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />
        <ListItemButton onClick={(event) => setLanguageAnchor(event.currentTarget)} sx={{ borderRadius: 1 }}>
          <ListItemIcon sx={{ minWidth: 40 }}><PublicRoundedIcon /></ListItemIcon><ListItemText primary={t("language")} secondary={languageLabels[language]} />
        </ListItemButton>
        <ListItemButton onClick={() => setResetOpen(true)} sx={{ borderRadius: 1 }}>
          <ListItemIcon sx={{ minWidth: 40 }}><RestartAltRoundedIcon /></ListItemIcon><ListItemText primary={t("reset")} />
        </ListItemButton>
        <Box sx={{ flex: 1 }} />
        <Button fullWidth variant="contained" startIcon={<AddRoundedIcon />} onClick={() => go("/add-outfit")}>{t("addOutfit")}</Button>
      </Drawer>

      <ConfirmDialog
        open={resetOpen}
        title={t("reset")}
        body="Your current local changes will be replaced with the original 28 items, 15 outfits, and 15 OOTDs."
        cancelLabel={t("cancel")}
        confirmLabel={t("confirm")}
        destructive
        onClose={() => setResetOpen(false)}
        onConfirm={() => { resetDemo(); notify(t("resetDone")); setResetOpen(false); setDrawer(false); go("/"); }}
      />
    </>
  );
}

function itemsCopy(language: Language, fallback: string) {
  if (language === "zh") return "一間安靜的衣櫥工作室";
  if (language === "fr") return "Un studio de garde-robe paisible";
  if (language === "ja") return "静かなワードローブ・スタジオ";
  if (language === "ko") return "고요한 옷장 스튜디오";
  return fallback;
}
