"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import { createSeedState } from "@/data/seed";
import { translate } from "@/lib/i18n";
import type { Item, Language, OOTD, Outfit, StyleTag, WardrobeState } from "@/lib/types";

const STORAGE_KEY = "ethereal-wardrobe-state-v1";
const LANGUAGE_KEY = "ethereal-wardrobe-language";

type WardrobeContextValue = WardrobeState & {
  language: Language;
  hydrated: boolean;
  t: (key: string) => string;
  setLanguage: (language: Language) => void;
  notify: (message: string) => void;
  addItems: (items: Item[]) => void;
  updateItem: (item: Item) => void;
  deleteItem: (id: string) => void;
  addTag: (name: string) => StyleTag;
  applyTag: (itemId: string, tagId: string) => void;
  deleteTag: (id: string) => void;
  addOutfit: (outfit: Outfit) => void;
  updateOutfit: (outfit: Outfit) => void;
  deleteOutfit: (id: string) => void;
  upsertOotd: (ootd: OOTD) => void;
  deleteOotd: (id: string) => void;
  resetDemo: () => void;
};

const WardrobeContext = createContext<WardrobeContextValue | null>(null);

const isLanguage = (value: string | null): value is Language => ["zh", "en", "fr", "ja", "ko"].includes(value ?? "");

export function WardrobeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WardrobeState>(() => createSeedState());
  const [language, setLanguageState] = useState<Language>("zh");
  const [hydrated, setHydrated] = useState(false);
  const [snack, setSnack] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const storedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
      if (stored) setState(JSON.parse(stored) as WardrobeState);
      if (isLanguage(storedLanguage)) setLanguageState(storedLanguage);
    } catch {
      setState(createSeedState());
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(LANGUAGE_KEY, language);
    document.documentElement.lang = language === "zh" ? "zh-Hant" : language;
  }, [language, hydrated]);

  const t = useCallback((key: string) => translate(language, key), [language]);
  const notify = useCallback((message: string) => setSnack(message), []);
  const setLanguage = useCallback((value: Language) => setLanguageState(value), []);

  const addItems = useCallback((newItems: Item[]) => setState((current) => ({ ...current, items: [...current.items, ...newItems] })), []);
  const updateItem = useCallback((item: Item) => setState((current) => ({ ...current, items: current.items.map((entry) => entry.id === item.id ? item : entry) })), []);
  const deleteItem = useCallback((id: string) => {
    setState((current) => {
      const outfits = current.outfits
        .map((outfit) => ({ ...outfit, itemIds: outfit.itemIds.filter((itemId) => itemId !== id) }))
        .filter((outfit) => outfit.itemIds.length > 0);
      const outfitIds = new Set(outfits.map((outfit) => outfit.id));
      return { ...current, items: current.items.filter((item) => item.id !== id), outfits, ootds: current.ootds.filter((ootd) => outfitIds.has(ootd.outfitId)) };
    });
  }, []);

  const addTag = useCallback((name: string) => {
    let result: StyleTag = { id: "", name };
    setState((current) => {
      const exact = current.tags.find((tag) => tag.name.toLocaleLowerCase() === name.trim().toLocaleLowerCase());
      if (exact) {
        result = exact;
        return current;
      }
      result = { id: `tag-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name: name.trim() };
      return { ...current, tags: [...current.tags, result] };
    });
    return result;
  }, []);

  const applyTag = useCallback((itemId: string, tagId: string) => {
    setState((current) => ({
      ...current,
      items: current.items.map((item) => item.id === itemId && !item.tagIds.includes(tagId) ? { ...item, tagIds: [...item.tagIds, tagId] } : item),
    }));
  }, []);

  const deleteTag = useCallback((id: string) => setState((current) => ({
    ...current,
    tags: current.tags.filter((tag) => tag.id !== id),
    items: current.items.map((item) => ({ ...item, tagIds: item.tagIds.filter((tagId) => tagId !== id) })),
  })), []);

  const addOutfit = useCallback((outfit: Outfit) => setState((current) => ({ ...current, outfits: [...current.outfits, outfit] })), []);
  const updateOutfit = useCallback((outfit: Outfit) => setState((current) => ({ ...current, outfits: current.outfits.map((entry) => entry.id === outfit.id ? outfit : entry) })), []);
  const deleteOutfit = useCallback((id: string) => setState((current) => ({ ...current, outfits: current.outfits.filter((outfit) => outfit.id !== id), ootds: current.ootds.filter((ootd) => ootd.outfitId !== id) })), []);
  const upsertOotd = useCallback((ootd: OOTD) => setState((current) => ({ ...current, ootds: [...current.ootds.filter((entry) => entry.id !== ootd.id && entry.date !== ootd.date), ootd] })), []);
  const deleteOotd = useCallback((id: string) => setState((current) => ({ ...current, ootds: current.ootds.filter((ootd) => ootd.id !== id) })), []);
  const resetDemo = useCallback(() => setState(createSeedState()), []);

  const value = useMemo<WardrobeContextValue>(() => ({
    ...state, language, hydrated, t, setLanguage, notify, addItems, updateItem, deleteItem, addTag, applyTag, deleteTag,
    addOutfit, updateOutfit, deleteOutfit, upsertOotd, deleteOotd, resetDemo,
  }), [state, language, hydrated, t, setLanguage, notify, addItems, updateItem, deleteItem, addTag, applyTag, deleteTag, addOutfit, updateOutfit, deleteOutfit, upsertOotd, deleteOotd, resetDemo]);

  return (
    <WardrobeContext.Provider value={value}>
      {children}
      <Snackbar open={Boolean(snack)} autoHideDuration={2600} onClose={() => setSnack("")} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity="success" variant="filled" onClose={() => setSnack("")} sx={{ borderRadius: 3, bgcolor: "#745e61", color: "#fff" }}>{snack}</Alert>
      </Snackbar>
    </WardrobeContext.Provider>
  );
}

export function useWardrobe() {
  const context = useContext(WardrobeContext);
  if (!context) throw new Error("useWardrobe must be used inside WardrobeProvider");
  return context;
}
