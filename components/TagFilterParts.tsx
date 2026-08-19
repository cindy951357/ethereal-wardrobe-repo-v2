import { Box, Checkbox, Chip, FormControl, InputLabel, ListItemText, MenuItem, Select, Typography } from "@mui/material";
import type { StyleTag } from "@/lib/types";

export function SelectedTagsList({ selectedIds, tags, onRemove }: {
  selectedIds: string[];
  tags: StyleTag[];
  onRemove: (tagId: string) => void;
}) {
  const selectedTags = selectedIds
    .map((tagId) => tags.find((tag) => tag.id === tagId))
    .filter((tag): tag is StyleTag => Boolean(tag));

  return (
    <Box className="selected-tags-list" aria-label="Selected style tags">
      {selectedTags.map((tag) => (
        <Chip key={tag.id} size="small" label={tag.name} onDelete={() => onRemove(tag.id)} />
      ))}
    </Box>
  );
}

export function TagFilterSelect({ tags, selectedIds, label, emptyLabel, selectedLabel, onChange }: {
  tags: StyleTag[];
  selectedIds: string[];
  label: string;
  emptyLabel: string;
  selectedLabel: string;
  onChange: (value: string[]) => void;
}) {
  const options = tags.map((tag) => (
    <MenuItem key={tag.id} value={tag.id}>
      <Checkbox size="small" checked={selectedIds.includes(tag.id)} />
      <ListItemText primary={tag.name} />
    </MenuItem>
  ));

  return (
    <FormControl size="small" sx={{ minWidth: 180 }}>
      <InputLabel shrink>{label}</InputLabel>
      <Select
        multiple
        displayEmpty
        value={selectedIds}
        label={label}
        onChange={(event) => onChange(typeof event.target.value === "string" ? event.target.value.split(",") : event.target.value)}
        renderValue={(selected) => <Typography component="span" variant="body2">{selected.length ? `${selectedLabel} ${selected.length}` : emptyLabel}</Typography>}
      >
        {options}
      </Select>
    </FormControl>
  );
}