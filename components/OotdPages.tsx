"use client";

import { useState } from "react";
import { Box, Button, Card, CardContent, Chip, IconButton, Paper, Stack, TextField, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import OutfitGrid from "@/components/OutfitGrid";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useWardrobe } from "@/context/WardrobeContext";

const todayKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

export function OotdPage({ navigate }: { navigate: (path: string) => void }) {
  const { ootds, outfits, items, deleteOotd, notify, t } = useWardrobe();
  const [deleteId, setDeleteId] = useState("");
  return (
    <Box className="page-shell">
      <Box className="page-heading">
        <Box><Typography className="eyebrow">CALENDAR / PLANNED LOOKS</Typography><Typography variant="h1">{t("viewOotd")}</Typography><Typography className="page-subtitle" color="text.secondary">Fifteen days, each with its own small composition.</Typography></Box>
        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => navigate("/add-ootd")}>{t("addOotd")}</Button>
      </Box>
      <Stack spacing={1.5}>
        {[...ootds].sort((a, b) => a.date.localeCompare(b.date)).map((entry) => {
          const outfit = outfits.find((value) => value.id === entry.outfitId);
          if (!outfit) return null;
          const lookItems = outfit.itemIds.map((id) => items.find((item) => item.id === id)).filter(Boolean) as typeof items;
          return (
            <Paper key={entry.id} className="ootd-list-row" elevation={0}>
              <Box className="ootd-list-date"><strong>{entry.date.slice(-2)}</strong><span>{new Intl.DateTimeFormat(undefined, { month: "short" }).format(new Date(`${entry.date}T12:00:00`))}</span></Box>
              <OutfitGrid items={lookItems} layout={outfit.layout} />
              <Box className="ootd-list-copy"><Typography variant="h5">{outfit.name}</Typography><Typography color="text.secondary" variant="body2">{entry.note || `${outfit.itemIds.length} ${t("pieces")}`}</Typography></Box>
              <Chip size="small" label={entry.date} />
              <Stack direction="row"><IconButton aria-label={t("edit")} onClick={() => navigate(`/edit-ootd/${entry.id}`)}><EditOutlinedIcon /></IconButton><IconButton aria-label={t("delete")} onClick={() => setDeleteId(entry.id)}><DeleteOutlineRoundedIcon /></IconButton></Stack>
            </Paper>
          );
        })}
      </Stack>
      <ConfirmDialog open={Boolean(deleteId)} title={t("confirmDelete")} body="This date will become empty on your wardrobe calendar." cancelLabel={t("cancel")} confirmLabel={t("delete")} destructive onClose={() => setDeleteId("")} onConfirm={() => { deleteOotd(deleteId); setDeleteId(""); notify(t("deleted")); }} />
    </Box>
  );
}

export function OotdEditorPage({ id, navigate }: { id?: string; navigate: (path: string) => void }) {
  const { ootds, outfits, items, upsertOotd, notify, t } = useWardrobe();
  const existing = id ? ootds.find((entry) => entry.id === id) : undefined;
  const [outfitId, setOutfitId] = useState(existing?.outfitId ?? outfits[0]?.id ?? "");
  const [date, setDate] = useState(existing?.date ?? todayKey());
  const [note, setNote] = useState(existing?.note ?? "");
  const [replaceOpen, setReplaceOpen] = useState(false);
  const [requiredOpen, setRequiredOpen] = useState(false);

  const commit = () => {
    upsertOotd({ id: existing?.id ?? `ootd-${Date.now()}`, outfitId, date, note: note.trim() });
    notify(existing ? t("updated") : t("ootdSaved"));
    navigate("/");
  };
  const submit = () => {
    if (!outfitId || !date) { setRequiredOpen(true); return; }
    const conflict = ootds.some((entry) => entry.date === date && entry.id !== existing?.id);
    if (conflict) { setReplaceOpen(true); return; }
    commit();
  };
  if (id && !existing) return <Paper className="empty-state"><Typography variant="h4">{t("routeNotFound")}</Typography><Button onClick={() => navigate("/")}>{t("backHome")}</Button></Paper>;

  return (
    <Box className="page-shell">
      <Box className="page-heading"><Box><Typography className="eyebrow">CALENDAR / OOTD</Typography><Typography variant="h1">{existing ? t("editOotd") : t("planOotd")}</Typography><Typography className="page-subtitle" color="text.secondary">Choose a look, then give it a day.</Typography></Box><Button variant="contained" onClick={submit}>{t("saveOotd")}</Button></Box>
      <Paper className="ootd-editor-card" elevation={0}>
        <Stack className="ootd-form" spacing={2.5}>
          <TextField type="date" label={t("date")} value={date} onChange={(event) => setDate(event.target.value)} InputLabelProps={{ shrink: true }} />
          <TextField multiline minRows={4} label={t("note")} value={note} onChange={(event) => setNote(event.target.value)} placeholder="A slow morning, a gallery afternoon…" />
          <Typography variant="caption" color="text.secondary">{t("chooseOutfit")}</Typography>
        </Stack>
        <Box className="ootd-outfit-picker">
          {outfits.map((outfit) => {
            const lookItems = outfit.itemIds.map((itemId) => items.find((item) => item.id === itemId)).filter(Boolean) as typeof items;
            const selected = outfit.id === outfitId;
            return (
              <Card key={outfit.id} className={`ootd-outfit-option ${selected ? "selected" : ""}`} elevation={0} onClick={() => setOutfitId(outfit.id)} role="button" tabIndex={0} onKeyDown={(event) => event.key === "Enter" && setOutfitId(outfit.id)}>
                <OutfitGrid items={lookItems} layout={outfit.layout} />
                <CardContent><Typography variant="h6">{outfit.name}</Typography><Typography variant="caption" color="text.secondary">{outfit.itemIds.length} {t("pieces")}</Typography></CardContent>
                {selected && <Box className="selected-badge"><CheckRoundedIcon fontSize="small" /></Box>}
              </Card>
            );
          })}
        </Box>
      </Paper>
      <ConfirmDialog open={replaceOpen} title={t("replaceOotd")} body={date} cancelLabel={t("cancel")} confirmLabel={t("replace")} onClose={() => setReplaceOpen(false)} onConfirm={() => { setReplaceOpen(false); commit(); }} />
      <ConfirmDialog open={requiredOpen} title={t("required")} body={`${t("date")} · ${t("chooseOutfit")}`} cancelLabel={t("cancel")} confirmLabel={t("confirm")} onClose={() => setRequiredOpen(false)} onConfirm={() => setRequiredOpen(false)} />
    </Box>
  );
}
