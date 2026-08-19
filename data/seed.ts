import type { Item, Outfit, WardrobeState } from "@/lib/types";

export const categories = [
  { id: "top", name: "Top" },
  { id: "bottom", name: "Bottom" },
  { id: "fullset", name: "Fullset" },
  { id: "outwear", name: "Outwear" },
  { id: "accessories", name: "Accessories" },
  { id: "shoes", name: "Shoes" },
];

export const tags = [
  { id: "romantic", name: "Romantic" },
  { id: "minimal", name: "Minimal" },
  { id: "parisian", name: "Parisian" },
  { id: "soft-tailoring", name: "Soft Tailoring" },
  { id: "weekend", name: "Weekend" },
  { id: "vintage", name: "Vintage" },
  { id: "monochrome", name: "Monochrome" },
  { id: "airy", name: "Airy" },
  { id: "office", name: "Office" },
  { id: "side-project", name: "Side Project" },
  { id: "balletcore", name: "Balletcore" },
  { id: "coastal", name: "Coastal" },
  { id: "cottage", name: "Cottage" },
  { id: "preppy", name: "Preppy" },
  { id: "evening", name: "Evening" },
  { id: "layered", name: "Layered" },
  { id: "artisan", name: "Artisan" },
  { id: "classic", name: "Classic" },
  { id: "street", name: "Street" },
  { id: "date-night", name: "Date Night" },
];

const sprite = (sheet: number, quadrant: number) => ({
  image: `/images/wardrobe-sheet-${sheet}.png`,
  sprite: {
    column: (quadrant % 2) as 0 | 1,
    row: Math.floor(quadrant / 2) as 0 | 1,
  },
});

export const items: Item[] = [
  { id: "top-1", name: "Ivory Bow Blouse", categoryId: "top", tagIds: ["romantic", "office", "preppy", "classic"], ...sprite(1, 0) },
  { id: "top-2", name: "Sage Ribbed Tank", categoryId: "top", tagIds: ["minimal", "weekend", "coastal"], ...sprite(1, 1) },
  { id: "top-3", name: "Rose Knit Top", categoryId: "top", tagIds: ["romantic", "vintage", "cottage"], ...sprite(1, 2) },
  { id: "top-4", name: "Mist Blue Shirt", categoryId: "top", tagIds: ["airy", "office", "preppy"], ...sprite(1, 3) },
  { id: "top-5", name: "Pearl Camisole", categoryId: "top", tagIds: ["minimal", "airy", "balletcore", "date-night"], ...sprite(2, 0) },
  { id: "top-6", name: "Lavender Tee", categoryId: "top", tagIds: ["weekend", "minimal", "street"], ...sprite(2, 1) },

  { id: "outwear-1", name: "Sand Trench", categoryId: "outwear", tagIds: ["parisian", "office", "classic", "layered"], ...sprite(2, 2) },
  { id: "outwear-2", name: "Cream Cardigan", categoryId: "outwear", tagIds: ["romantic", "weekend", "cottage", "layered"], ...sprite(2, 3) },
  { id: "outwear-3", name: "Dove Blazer", categoryId: "outwear", tagIds: ["soft-tailoring", "office", "classic", "preppy"], ...sprite(3, 0) },
  { id: "outwear-4", name: "Blush Cropped Jacket", categoryId: "outwear", tagIds: ["romantic", "soft-tailoring", "street"], ...sprite(3, 1) },

  { id: "bottom-1", name: "Charcoal Wide-leg Trousers", categoryId: "bottom", tagIds: ["soft-tailoring", "monochrome", "street"], ...sprite(3, 2) },
  { id: "bottom-2", name: "Oat Tailored Trousers", categoryId: "bottom", tagIds: ["office", "minimal"], ...sprite(3, 3) },
  { id: "bottom-3", name: "Slate Straight Jeans", categoryId: "bottom", tagIds: ["weekend", "minimal"], ...sprite(4, 0) },
  { id: "bottom-4", name: "Champagne Pleated Skirt", categoryId: "bottom", tagIds: ["romantic", "parisian", "balletcore", "evening"], ...sprite(4, 1) },
  { id: "bottom-5", name: "Rose Satin Skirt", categoryId: "bottom", tagIds: ["romantic", "airy", "date-night", "evening"], ...sprite(4, 2) },
  { id: "bottom-6", name: "Sage A-line Skirt", categoryId: "bottom", tagIds: ["vintage", "weekend", "cottage", "artisan"], ...sprite(4, 3) },

  { id: "fullset-1", name: "Ivory Slip Dress", categoryId: "fullset", tagIds: ["minimal", "airy", "evening"], ...sprite(5, 0) },
  { id: "fullset-2", name: "Mist Shirt Dress", categoryId: "fullset", tagIds: ["office", "soft-tailoring", "classic"], ...sprite(5, 1) },
  { id: "fullset-3", name: "Lavender Knit Dress", categoryId: "fullset", tagIds: ["romantic", "minimal", "balletcore"], ...sprite(5, 2) },
  { id: "fullset-4", name: "Blush Wrap Dress", categoryId: "fullset", tagIds: ["romantic", "parisian", "date-night"], ...sprite(5, 3) },

  { id: "shoes-1", name: "Ivory Ballet Flats", categoryId: "shoes", tagIds: ["parisian", "romantic", "balletcore"], ...sprite(6, 0) },
  { id: "shoes-2", name: "Taupe Loafers", categoryId: "shoes", tagIds: ["office", "soft-tailoring"], ...sprite(6, 1) },
  { id: "shoes-3", name: "Pearl Kitten Heels", categoryId: "shoes", tagIds: ["romantic", "office"], ...sprite(6, 2) },
  { id: "shoes-4", name: "Slate Ankle Boots", categoryId: "shoes", tagIds: ["minimal", "weekend", "street"], ...sprite(6, 3) },

  { id: "acc-1", name: "Cream Beret", categoryId: "accessories", tagIds: ["parisian", "vintage", "artisan"], ...sprite(7, 0) },
  { id: "acc-2", name: "Cloud Silk Scarf", categoryId: "accessories", tagIds: ["airy", "romantic", "coastal", "artisan"], ...sprite(7, 1) },
  { id: "acc-3", name: "Pearl Necklace", categoryId: "accessories", tagIds: ["romantic", "vintage", "evening", "date-night"], ...sprite(7, 2) },
  { id: "acc-4", name: "Silver Pendant", categoryId: "accessories", tagIds: ["minimal", "monochrome", "side-project"], ...sprite(7, 3) },
];

export const outfits: Outfit[] = [
  { id: "outfit-1", name: "Pearl Morning", layout: 4, itemIds: ["top-1", "bottom-2", "shoes-1", "acc-3"] },
  { id: "outfit-2", name: "Sage Sunday", layout: 4, itemIds: ["top-2", "bottom-6", "outwear-2", "shoes-1"] },
  { id: "outfit-3", name: "Quiet Office", layout: 4, itemIds: ["top-4", "bottom-1", "outwear-3", "shoes-2"] },
  { id: "outfit-4", name: "Lavender Pause", layout: 1, itemIds: ["fullset-3"] },
  { id: "outfit-5", name: "Paris in Blush", layout: 9, itemIds: ["top-3", "bottom-4", "outwear-1", "shoes-1", "acc-1"] },
  { id: "outfit-6", name: "Soft Geometry", layout: 4, itemIds: ["top-5", "bottom-1", "outwear-4", "shoes-3"] },
  { id: "outfit-7", name: "Mist Monday", layout: 1, itemIds: ["fullset-2"] },
  { id: "outfit-8", name: "Rosewater", layout: 4, itemIds: ["top-5", "bottom-5", "shoes-3", "acc-3"] },
  { id: "outfit-9", name: "Gallery Afternoon", layout: 9, itemIds: ["top-6", "bottom-3", "outwear-1", "shoes-4", "acc-4"] },
  { id: "outfit-10", name: "Ivory Evening", layout: 1, itemIds: ["fullset-1"] },
  { id: "outfit-11", name: "Airy Layers", layout: 9, itemIds: ["top-4", "bottom-4", "outwear-2", "shoes-1", "acc-2", "acc-3"] },
  { id: "outfit-12", name: "Blush Appointment", layout: 1, itemIds: ["fullset-4"] },
  { id: "outfit-13", name: "Monochrome Muse", layout: 4, itemIds: ["top-5", "bottom-1", "outwear-3", "shoes-4"] },
  { id: "outfit-14", name: "Country Poem", layout: 9, itemIds: ["top-1", "bottom-6", "outwear-2", "shoes-2", "acc-2"] },
  { id: "outfit-15", name: "Cafe Sketches", layout: 4, itemIds: ["top-3", "bottom-3", "outwear-1", "acc-1"] },
];

const localDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export function createSeedState(now = new Date()): WardrobeState {
  const year = now.getFullYear();
  const month = now.getMonth();
  const days = [1, 3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28];
  return {
    categories,
    tags,
    items,
    outfits,
    ootds: outfits.map((outfit, index) => ({
      id: `ootd-${index + 1}`,
      outfitId: outfit.id,
      date: localDate(new Date(year, month, days[index])),
      note: index % 3 === 0 ? "A gentle day, dressed with intention." : "",
    })),
  };
}
