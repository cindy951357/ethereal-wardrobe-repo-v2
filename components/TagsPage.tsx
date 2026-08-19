"use client";

import { useState } from "react";
import { Box, Button, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useWardrobe } from "@/context/WardrobeContext";

export default function TagsPage() {
  const { tags, items, addTag, deleteTag, notify, t } = useWardrobe();
  const [name, setName] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const create = () => {
    if (!name.trim()) return;
    const before = tags.length;
    addTag(name.trim());
    if (tags.length === before) notify(t("tagCreated"));
    setName("");
  };
  return (
    <Box className="page-shell tags-page">
      <Box className="page-heading"><Box><Typography className="eyebrow">WARDROBE / TAXONOMY</Typography><Typography variant="h1">{t("manageTags")}</Typography><Typography className="page-subtitle" color="text.secondary">Tags keep the language you type; switching the interface language never changes them.</Typography></Box></Box>
      <Paper className="tag-create-card" elevation={0}>
        <TextField fullWidth label={t("newTag")} value={name} onChange={(event) => setName(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); create(); } }} InputProps={{ startAdornment: <InputAdornment position="start"><SellOutlinedIcon /></InputAdornment> }} />
        <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={create}>{t("add")}</Button>
      </Paper>
      <Box className="tag-management-grid">
        {tags.map((tag, index) => {
          const count = items.filter((item) => item.tagIds.includes(tag.id)).length;
          return (
            <Paper key={tag.id} className="tag-management-row" elevation={0}>
              <Box className="tag-index">{String(index + 1).padStart(2, "0")}</Box>
              <Box><Typography variant="h6">{tag.name}</Typography><Typography variant="body2" color="text.secondary">{count} {t("pieces")}</Typography></Box>
              <Box sx={{ flex: 1 }} />
              <IconButton aria-label={`${t("delete")} ${tag.name}`} onClick={() => setDeleteId(tag.id)}><DeleteOutlineRoundedIcon /></IconButton>
            </Paper>
          );
        })}
      </Box>
      <ConfirmDialog open={Boolean(deleteId)} title={t("confirmDelete")} body={t("tagDeleteBody")} cancelLabel={t("cancel")} confirmLabel={t("delete")} destructive onClose={() => setDeleteId("")} onConfirm={() => { deleteTag(deleteId); setDeleteId(""); notify(t("deleted")); }} />
    </Box>
  );
}
