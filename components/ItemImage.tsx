import { Box } from "@mui/material";
import type { Item } from "@/lib/types";

export default function ItemImage({ item, className = "" }: { item: Item; className?: string }) {
  if (item.sprite) {
    return (
      <Box
        role="img"
        aria-label={item.name}
        className={`item-image ${className}`}
        sx={{
          backgroundImage: `url(${item.image})`,
          backgroundSize: "200% 200%",
          backgroundPosition: `${item.sprite.column * 100}% ${item.sprite.row * 100}%`,
        }}
      />
    );
  }
  return <Box component="img" src={item.image} alt={item.name} className={`item-image uploaded ${className}`} />;
}
