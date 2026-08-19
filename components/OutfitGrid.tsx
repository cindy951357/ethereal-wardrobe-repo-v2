import { Box } from "@mui/material";
import ItemImage from "@/components/ItemImage";
import type { Item, OutfitLayout } from "@/lib/types";

export default function OutfitGrid({ items, layout, className = "" }: { items: Item[]; layout: OutfitLayout; className?: string }) {
  const columns = layout === 1 ? 1 : layout === 4 ? 2 : 3;
  return (
    <Box className={`outfit-grid ${className}`} sx={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: layout }).map((_, index) => (
        <Box className="outfit-grid-cell" key={items[index]?.id ?? `empty-${index}`}>
          {items[index] ? <ItemImage item={items[index]} /> : <Box className="empty-grid-cell" />}
        </Box>
      ))}
    </Box>
  );
}
