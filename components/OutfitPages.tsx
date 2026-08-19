"use client";

import { useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
  IconButton, Paper, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import OutfitGrid from "@/components/OutfitGrid";
import ItemImage from "@/components/ItemImage";
import FilterBar from "@/components/FilterBar";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useWardrobe } from "@/context/WardrobeContext";
import type { OutfitLayout } from "@/lib/types";

export function OutfitsPage({ navigate }: { navigate: (path: string) => void }) {
  const { outfits, items, deleteOutfit, notify, t } = useWardrobe();
  const [deleteId, setDeleteId] = useState("");
  return (
    <Box className="page-shell">
      <Box className="page-heading">
        <Box><Typography className="eyebrow">LOOKBOOK / {outfits.length} LOOKS</Typography><Typography variant="h1">{t("viewOutfits")}</Typography><Typography className="page-subtitle" color="text.secondary">Small compositions for slow mornings and luminous evenings.</Typography></Box>
        <Button startIcon={<AddRoundedIcon />} variant="contained" onClick={() => navigate("/add-outfit")}>{t("addOutfit")}</Button>
      </Box>
      <Box className="outfits-list-grid">
        {outfits.map((outfit) => {
          const lookItems = outfit.itemIds.map((id) => items.find((item) => item.id === id)).filter(Boolean) as typeof items;
          return (
            <Card key={outfit.id} className="outfit-card" elevation={0}>
              <OutfitGrid items={lookItems} layout={outfit.layout} />
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box><Typography variant="h5">{outfit.name}</Typography><Typography variant="body2" color="text.secondary">{outfit.itemIds.length} {t("pieces")} · {outfit.layout}-grid</Typography></Box>
                  <Stack direction="row"><IconButton aria-label={t("edit")} onClick={() => navigate(`/edit-outfit/${outfit.id}`)}><EditOutlinedIcon /></IconButton><IconButton aria-label={t("delete")} onClick={() => setDeleteId(outfit.id)}><DeleteOutlineRoundedIcon /></IconButton></Stack>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>
      <ConfirmDialog open={Boolean(deleteId)} title={t("confirmDelete")} body="Any OOTD using this outfit will also be removed from the calendar." cancelLabel={t("cancel")} confirmLabel={t("delete")} destructive onClose={() => setDeleteId("")} onConfirm={() => { deleteOutfit(deleteId); setDeleteId(""); notify(t("deleted")); }} />
    </Box>
  );
}

export function OutfitEditorPage({ id, navigate }: { id?: string; navigate: (path: string) => void }) {
  const { outfits, items, addOutfit, updateOutfit, notify, t } = useWardrobe();
  const existing = id ? outfits.find((outfit) => outfit.id === id) : undefined;
  const [name, setName] = useState(existing?.name ?? "");
  const [layout, setLayout] = useState<OutfitLayout>(existing?.layout ?? 4);
  const [selectedIds, setSelectedIds] = useState<string[]>(existing?.itemIds ?? []);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [tagFilters, setTagFilters] = useState<string[]>([]);
  const [errorOpen, setErrorOpen] = useState(false);
  const [requiredOpen, setRequiredOpen] = useState(false);

  const filtered = items.filter((item) => (!categoryFilter || item.categoryId === categoryFilter) && (!tagFilters.length || tagFilters.some((tagId) => item.tagIds.includes(tagId))));
  const selectedItems = selectedIds.map((itemId) => items.find((item) => item.id === itemId)).filter(Boolean) as typeof items;
  const toggle = (itemId: string) => {
    if (selectedIds.includes(itemId)) { setSelectedIds((current) => current.filter((idValue) => idValue !== itemId)); return; }
    if (selectedIds.length >= 9) { setErrorOpen(true); return; }
    setSelectedIds((current) => [...current, itemId]);
  };
  const validCount = layout === 1 ? selectedIds.length === 1 : layout === 4 ? selectedIds.length >= 2 && selectedIds.length <= 4 : selectedIds.length >= 5 && selectedIds.length <= 9;
  const submit = () => {
    if (!name.trim()) { setRequiredOpen(true); return; }
    if (!validCount) { setErrorOpen(true); return; }
    const value = { id: existing?.id ?? `outfit-${Date.now()}`, name: name.trim(), layout, itemIds: selectedIds };
    if (existing) updateOutfit(value); else addOutfit(value);
    notify(existing ? t("updated") : t("outfitSaved"));
    navigate("/view-outfits");
  };
  if (id && !existing) return <Paper className="empty-state"><Typography variant="h4">{t("routeNotFound")}</Typography><Button onClick={() => navigate("/view-outfits")}>{t("viewOutfits")}</Button></Paper>;

  return (
    <Box className="page-shell">
      <Box className="page-heading"><Box><Typography className="eyebrow">LOOKBOOK / COMPOSER</Typography><Typography variant="h1">{existing ? t("editOutfit") : t("createOutfit")}</Typography><Typography className="page-subtitle" color="text.secondary">Build a quiet visual story, one piece at a time.</Typography></Box><Button variant="contained" onClick={submit}>{t("saveOutfit")}</Button></Box>
      <Box className="outfit-editor-layout">
        <Paper className="outfit-composer-panel" elevation={0}>
          <TextField label={t("outfitName")} value={name} onChange={(event) => setName(event.target.value)} fullWidth />
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>{t("layout")}</Typography>
            <ToggleButtonGroup exclusive fullWidth value={layout} onChange={(_, next: OutfitLayout | null) => next && setLayout(next)}>
              <ToggleButton value={1}>1 × 1</ToggleButton><ToggleButton value={4}>2 × 2</ToggleButton><ToggleButton value={9}>3 × 3</ToggleButton>
            </ToggleButtonGroup>
            <Typography variant="caption" color={validCount ? "success.main" : "text.secondary"} sx={{ display: "block", mt: 1 }}>{layout === 1 ? t("layoutOne") : layout === 4 ? t("layoutFour") : t("layoutNine")}</Typography>
          </Box>
          <Box className="composer-preview"><OutfitGrid items={selectedItems} layout={layout} /></Box>
          <Stack direction="row" justifyContent="space-between" alignItems="center"><Typography variant="body2">{selectedIds.length} {t("selected")}</Typography>{validCount && <Chip size="small" icon={<CheckRoundedIcon />} label="Ready" color="success" />}</Stack>
        </Paper>
        <Box className="outfit-picker-panel">
          <FilterBar compact category={categoryFilter} selectedTags={tagFilters} onCategory={setCategoryFilter} onTags={setTagFilters} />
          <Box className="outfit-item-picker">
            {filtered.map((item) => {
              const selected = selectedIds.includes(item.id);
              return (
                <Card key={item.id} className={`picker-item-card ${selected ? "selected" : ""}`} onClick={() => toggle(item.id)} elevation={0} role="button" tabIndex={0} onKeyDown={(event) => event.key === "Enter" && toggle(item.id)}>
                  <Box className="picker-item-image"><ItemImage item={item} /></Box>
                  <Typography variant="body2">{item.name}</Typography>
                  {selected && <Box className="selected-badge"><CheckRoundedIcon fontSize="small" /></Box>}
                </Card>
              );
            })}
          </Box>
        </Box>
      </Box>
      <Dialog open={errorOpen} onClose={() => setErrorOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 1 } }}><DialogTitle>{t("invalidOutfit")}</DialogTitle><DialogContent><DialogContentText>{t("invalidOutfitBody")}</DialogContentText></DialogContent><DialogActions><Button variant="contained" onClick={() => setErrorOpen(false)}>{t("confirm")}</Button></DialogActions></Dialog>
      <Dialog open={requiredOpen} onClose={() => setRequiredOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 1 } }}><DialogTitle>{t("required")}</DialogTitle><DialogContent><DialogContentText>{t("outfitName")}</DialogContentText></DialogContent><DialogActions><Button onClick={() => setRequiredOpen(false)}>{t("confirm")}</Button></DialogActions></Dialog>
    </Box>
  );
}
