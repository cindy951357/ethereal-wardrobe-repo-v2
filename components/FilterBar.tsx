import { Box, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { useWardrobe } from "@/context/WardrobeContext";

export default function FilterBar({ category, tag, onCategory, onTag, compact = false }: {
  category: string;
  tag: string;
  onCategory: (value: string) => void;
  onTag: (value: string) => void;
  compact?: boolean;
}) {
  const { categories, tags, t } = useWardrobe();
  return (
    <Stack className={`filter-bar ${compact ? "compact" : ""}`} direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }}>
      {!compact && <Box className="filter-label"><FilterAltOutlinedIcon fontSize="small" /><Typography variant="body2">{t("filter")}</Typography></Box>}
      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel>{t("category")}</InputLabel>
        <Select value={category} label={t("category")} onChange={(event) => onCategory(event.target.value)}>
          <MenuItem value="">{t("allCategories")}</MenuItem>
          {categories.map((entry) => <MenuItem key={entry.id} value={entry.id}>{entry.name}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>{t("styleTag")}</InputLabel>
        <Select value={tag} label={t("styleTag")} onChange={(event) => onTag(event.target.value)}>
          <MenuItem value="">{t("allTags")}</MenuItem>
          {tags.map((entry) => <MenuItem key={entry.id} value={entry.id}>{entry.name}</MenuItem>)}
        </Select>
      </FormControl>
    </Stack>
  );
}
