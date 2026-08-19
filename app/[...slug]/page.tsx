import WardrobeApp from "@/components/WardrobeApp";
import { items, outfits } from "@/data/seed";

export function generateStaticParams() {
  const routes = [
    "view-items",
    "add-item",
    "view-outfits",
    "add-outfit",
    "view-ootd",
    "add-ootd",
    "tags",
  ];

  return [
    ...routes.map((route) => ({ slug: [route] })),
    ...items.map((item) => ({ slug: ["edit-item", item.id] })),
    ...outfits.map((outfit) => ({ slug: ["edit-outfit", outfit.id] })),
  ];
}

export default function CatchAllPage() {
  return <WardrobeApp />;
}
