"use client";

import { ChangeEvent, KeyboardEvent, useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
  FormControl, IconButton, InputAdornment, InputLabel, Menu, MenuItem, OutlinedInput, Paper, Popover, Select,
  Stack, TextField, Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import UploadRoundedIcon from "@mui/icons-material/UploadRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ItemImage from "@/components/ItemImage";
import FilterBar from "@/components/FilterBar";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useWardrobe } from "@/context/WardrobeContext";
import type { Item } from "@/lib/types";

export function ItemsPage({ navigate }: { navigate: (path: string) => void }) {
  const { items, tags, categories, addTag, applyTag, deleteItem, notify, t } = useWardrobe();
  const [categoryFilter, setCategoryFilter] = useState("");
  const [tagFilters, setTagFilters] = useState<string[]>([]);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [activeItemId, setActiveItemId] = useState("");
  const [tagAnchor, setTagAnchor] = useState<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [deleteId, setDeleteId] = useState("");

  const filtered = items.filter((item) => (!categoryFilter || item.categoryId === categoryFilter) && (!tagFilters.length || tagFilters.some((tagId) => item.tagIds.includes(tagId))));
  const activeItem = items.find((item) => item.id === activeItemId);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingTags = tags.filter((tag) => !normalizedQuery || tag.name.toLocaleLowerCase().includes(normalizedQuery));
  const exactMatch = tags.some((tag) => tag.name.toLocaleLowerCase() === normalizedQuery);

  const openMenu = (event: React.MouseEvent<HTMLElement>, itemId: string) => {
    event.stopPropagation();
    setActiveItemId(itemId);
    setMenuAnchor(event.currentTarget);
  };
  const openTagPicker = () => {
    const anchor = menuAnchor;
    setMenuAnchor(null);
    setQuery("");
    setTagAnchor(anchor);
  };
  const createCurrentTag = () => {
    const name = query.trim();
    if (!name || exactMatch) return;
    addTag(name);
    notify(t("tagCreated"));
  };
  const apply = (tagId: string) => {
    if (!activeItem || activeItem.tagIds.includes(tagId)) return;
    applyTag(activeItem.id, tagId);
    notify(t("tagApplied"));
  };

  return (
    <Box className="page-shell">
      <Box className="page-heading">
        <Box><Typography className="eyebrow">WARDROBE / 28 PIECES</Typography><Typography variant="h1">{t("viewItems")}</Typography><Typography className="page-subtitle" color="text.secondary">Every piece, softly catalogued and ready to become a look.</Typography></Box>
        <Button startIcon={<AddRoundedIcon />} variant="contained" onClick={() => navigate("/add-item")}>{t("addItem")}</Button>
      </Box>

      <FilterBar category={categoryFilter} selectedTags={tagFilters} onCategory={setCategoryFilter} onTags={setTagFilters} />

      {filtered.length ? (
        <Box className="items-grid">
          {filtered.map((item) => (
            <Card key={item.id} className="item-card" elevation={0}>
              <Box className="item-card-image"><ItemImage item={item} /></Box>
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="caption" color="text.secondary">{categories.find((entry) => entry.id === item.categoryId)?.name}</Typography>
                <Stack direction="row" gap={0.75} flexWrap="wrap" className="tag-chips">
                  {item.tagIds.slice(0, 3).map((tagId) => <Chip key={tagId} size="small" label={tags.find((tag) => tag.id === tagId)?.name} />)}
                </Stack>
              </CardContent>
              <IconButton className="item-more" aria-label={`${t("more")} ${item.name}`} onClick={(event) => openMenu(event, item.id)}><MoreHorizRoundedIcon /></IconButton>
            </Card>
          ))}
        </Box>
      ) : (
        <Paper className="empty-state" elevation={0}><Typography variant="h5">{t("noResults")}</Typography><Button onClick={() => { setCategoryFilter(""); setTagFilters([]); }}>{t("clearFilters")}</Button></Paper>
      )}

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)} PaperProps={{ sx: { borderRadius: 1, minWidth: 190 } }}>
        <MenuItem onClick={openTagPicker}><SellOutlinedIcon fontSize="small" sx={{ mr: 1.5 }} />{t("addStyleTag")}</MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate(`/edit-item/${activeItemId}`); }}><EditOutlinedIcon fontSize="small" sx={{ mr: 1.5 }} />{t("edit")}</MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); setDeleteId(activeItemId); }} sx={{ color: "error.main" }}><DeleteOutlineRoundedIcon fontSize="small" sx={{ mr: 1.5 }} />{t("delete")}</MenuItem>
      </Menu>

      <Popover
        open={Boolean(tagAnchor)}
        anchorEl={tagAnchor}
        onClose={() => setTagAnchor(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "bottom", horizontal: "right" }}
        PaperProps={{ className: "tag-picker-paper" }}
      >
        <Box className="tag-picker-header">
          <TextField
            autoFocus fullWidth size="small" placeholder={t("searchTags")} value={query} onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => { if (event.key === "Enter") { event.preventDefault(); createCurrentTag(); } }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon fontSize="small" /></InputAdornment> }}
          />
          <IconButton size="small" aria-label={t("close")} onClick={() => setTagAnchor(null)}><CloseRoundedIcon fontSize="small" /></IconButton>
        </Box>
        <Box className="tag-picker-results">
          {matchingTags.map((tag) => {
            const isApplied = activeItem?.tagIds.includes(tag.id);
            return <Button key={tag.id} className="tag-result" fullWidth onClick={() => apply(tag.id)} disabled={isApplied} endIcon={isApplied ? <CheckRoundedIcon /> : undefined}>{tag.name}</Button>;
          })}
          {normalizedQuery && !exactMatch && (
            <Button fullWidth className="create-tag-result" onClick={createCurrentTag}><AddRoundedIcon fontSize="small" /> {t("create")} &quot;{query.trim()}&quot;</Button>
          )}
        </Box>
      </Popover>

      <ConfirmDialog open={Boolean(deleteId)} title={t("confirmDelete")} body="This item will be removed from any outfit that uses it." cancelLabel={t("cancel")} confirmLabel={t("delete")} destructive onClose={() => setDeleteId("")} onConfirm={() => { deleteItem(deleteId); setDeleteId(""); notify(t("deleted")); }} />
    </Box>
  );
}

type UploadPreview = {
  name: string;
  imageUrl: string;
};

export function ItemEditorPage({ id, navigate }: { id?: string; navigate: (path: string) => void }) {
  const { items, categories, tags, addItems, updateItem, notify, t } = useWardrobe();
  const existing = id ? items.find((item) => item.id === id) : undefined;
  const [name, setName] = useState(existing?.name ?? "");
  const [categoryId, setCategoryId] = useState(existing?.categoryId ?? categories[0]?.id ?? "top");
  const [tagIds, setTagIds] = useState<string[]>(existing?.tagIds ?? []);
  const [uploads, setUploads] = useState<UploadPreview[]>([]);
  const [error, setError] = useState("");

  const title = existing ? t("edit") : t("addItem");
  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(event.target.files ?? [])
    .filter((file) => file.type.startsWith("image/"));

  const previews = files.map((file) => ({
    name: file.name.replace(/\.[^.]+$/, ""),
    imageUrl: URL.createObjectURL(file),
  }));

  setUploads((current) => {
    if (!existing) return [...current, ...previews];

    current.forEach((upload) => URL.revokeObjectURL(upload.imageUrl));
    previews.slice(1).forEach((upload) => URL.revokeObjectURL(upload.imageUrl));
    return previews.slice(0, 1);
  });

  event.target.value = "";
};

  const submit = () => {
    if (existing) {
      if (!name.trim() || !categoryId) { setError(t("required")); return; }
      const updated: Item = {
        ...existing, name: name.trim(), categoryId, tagIds,
        ...(uploads[0] ? { image: uploads[0].imageUrl, sprite: undefined } : {}),
      };
      updateItem(updated); notify(t("updated")); navigate("/view-items"); return;
    }
    if (!uploads.length) { setError(t("chooseAtLeastOne")); return; }
    const stamp = Date.now();
    addItems(uploads.map((upload, index) => ({ id: `item-${stamp}-${index}`, name: upload.name || `${t("items")} ${index + 1}`, categoryId, tagIds, image: upload.imageUrl })));
    notify(t("itemsSaved"));
    navigate("/view-items");
  };

  const removeUpload = (index: number) => {
    setUploads((current) => {
      const removed = current[index];
      if (removed) URL.revokeObjectURL(removed.imageUrl);
      return current.filter((_, entryIndex) => entryIndex !== index);
    });
  };

  if (id && !existing) return <NotFound navigate={navigate} />;

  return (
    <Box className="page-shell editor-page">
      <Box className="page-heading"><Box><Typography className="eyebrow">WARDROBE / ITEM</Typography><Typography variant="h1">{title}</Typography></Box></Box>
      <Paper className="editor-card" elevation={0}>
        <Box className="editor-media-column">
          {existing && !uploads[0] && <Box className="edit-item-preview"><ItemImage item={existing} /></Box>}
          {!existing && !uploads.length && <Typography variant="h4" className="upload-watermark">01—28</Typography>}
          <Stack className="upload-preview-grid">
            {uploads.map((upload, index) => (
              <Box className="upload-preview" key={`${upload.name}-${index}`}>
                <Box component="img" src={upload.imageUrl} alt={upload.name} />
                <IconButton size="small" onClick={() => removeUpload(index)}><CloseRoundedIcon fontSize="small" /></IconButton>
              </Box>
            ))}
          </Stack>
          <Button component="label" className="upload-dropzone" startIcon={<UploadRoundedIcon />}>
            <Box><strong>{existing ? t("chooseFiles") : t("batchUpload")}</strong><small>{t("uploadHint")}</small></Box>
            <input hidden type="file" accept="image/png,image/jpeg,image/webp" multiple={!existing} onChange={handleFiles} />
          </Button>
        </Box>
        <Stack className="editor-form-column" spacing={2.5}>
          {existing && <TextField label={t("itemName")} value={name} onChange={(event) => setName(event.target.value)} fullWidth />}
          <FormControl fullWidth><InputLabel>{t("category")}</InputLabel><Select value={categoryId} label={t("category")} onChange={(event) => setCategoryId(event.target.value)}>{categories.map((entry) => <MenuItem key={entry.id} value={entry.id}>{entry.name}</MenuItem>)}</Select></FormControl>
          <FormControl fullWidth>
            <InputLabel>{t("tagsForItems")}</InputLabel>
            <Select multiple value={tagIds} label={t("tagsForItems")} onChange={(event) => setTagIds(typeof event.target.value === "string" ? event.target.value.split(",") : event.target.value)} input={<OutlinedInput label={t("tagsForItems")} />} renderValue={(selected) => <Box sx={{ display: "flex", flexWrap: "wrap", gap: .5 }}>{selected.map((value) => <Chip key={value} size="small" label={tags.find((tag) => tag.id === value)?.name} />)}</Box>}>
              {tags.map((tag) => <MenuItem key={tag.id} value={tag.id}>{tag.name}</MenuItem>)}
            </Select>
          </FormControl>
          {!existing && uploads.length > 0 && <Typography variant="body2" color="text.secondary">{uploads.length} {t("selected")}</Typography>}
          <Stack direction="row" spacing={1.5} justifyContent="flex-end"><Button color="inherit" onClick={() => navigate("/view-items")}>{t("cancel")}</Button><Button variant="contained" onClick={submit}>{t("saveItem")}</Button></Stack>
        </Stack>
      </Paper>
      <Dialog open={Boolean(error)} onClose={() => setError("")} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 1 } }}><DialogTitle>{t("required")}</DialogTitle><DialogContent><DialogContentText>{error}</DialogContentText></DialogContent><DialogActions><Button onClick={() => setError("")}>{t("confirm")}</Button></DialogActions></Dialog>
    </Box>
  );
}

function NotFound({ navigate }: { navigate: (path: string) => void }) {
  const { t } = useWardrobe();
  return <Paper className="empty-state"><Typography variant="h4">{t("routeNotFound")}</Typography><Button onClick={() => navigate("/")}>{t("backHome")}</Button></Paper>;
}
