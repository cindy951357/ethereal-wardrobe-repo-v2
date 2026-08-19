import { Box, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { SelectedTagsList, TagFilterSelect } from "@/components/TagFilterParts";
import { useWardrobe } from "@/context/WardrobeContext";

export default function FilterBar({ category, selectedTags, onCategory, onTags, compact = false }: {
  category: string;
  selectedTags: string[];
  onCategory: (value: string) => void;
  onTags: (value: string[]) => void;
  compact?: boolean;
}) {
  const { categories, tags, t } = useWardrobe();
  return (
    <Stack className={`filter-bar ${compact ? "compact" : ""}`} direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "flex-start" }}>
      {!compact && <Box className="filter-label"><FilterAltOutlinedIcon fontSize="small" /><Typography variant="body2">{t("filter")}</Typography></Box>}
      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel>{t("category")}</InputLabel>
        <Select value={category} label={t("category")} onChange={(event) => onCategory(event.target.value)}>
          <MenuItem value="">{t("allCategories")}</MenuItem>
          {categories.map((entry) => <MenuItem key={entry.id} value={entry.id}>{entry.name}</MenuItem>)}
        </Select>
      </FormControl>
      <Box className="tag-filter-group">
        <TagFilterSelect tags={tags} selectedIds={selectedTags} label={t("styleTag")} emptyLabel={t("allTags")} selectedLabel={t("selected")} onChange={onTags} />
        <SelectedTagsList selectedIds={selectedTags} tags={tags} onRemove={(tagId) => onTags(selectedTags.filter((id) => id !== tagId))} />
      </Box>
    </Stack>
  );
}
