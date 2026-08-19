export type Language = "zh" | "en" | "fr" | "ja" | "ko";

export type Category = {
  id: string;
  name: string;
};

export type StyleTag = {
  id: string;
  name: string;
};

export type SpritePosition = {
  column: 0 | 1;
  row: 0 | 1;
};

export type Item = {
  id: string;
  name: string;
  categoryId: string;
  tagIds: string[];
  image: string;
  sprite?: SpritePosition;
};

export type OutfitLayout = 1 | 4 | 9;

export type Outfit = {
  id: string;
  name: string;
  itemIds: string[];
  layout: OutfitLayout;
};

export type OOTD = {
  id: string;
  outfitId: string;
  date: string;
  note?: string;
};

export type WardrobeState = {
  categories: Category[];
  tags: StyleTag[];
  items: Item[];
  outfits: Outfit[];
  ootds: OOTD[];
};
