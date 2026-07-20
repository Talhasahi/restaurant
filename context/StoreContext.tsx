"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FilterKey, MenuItem } from "@/lib/data";

interface StoreValue {
  // menu filter (shared between Category, Menu filter buttons and Search overlay)
  filter: FilterKey;
  setFilter: (f: FilterKey) => void;
  filterAndScroll: (f: FilterKey) => void;

  // menu detail modal
  activeItem: MenuItem | null;
  openItem: (item: MenuItem) => void;
  closeItem: () => void;

  // gallery lightbox (index into GALLERY_ITEMS, or -1 when closed)
  galleryIndex: number;
  openGallery: (i: number) => void;
  closeGallery: () => void;
  setGalleryIndex: (i: number) => void;

  // search overlay
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;

  // video lightbox (youtube id or null)
  videoId: string | null;
  setVideoId: (id: string | null) => void;

  // cart
  cartCount: number;
  addToCart: (qty: number) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function smoothScrollTo(id: string, offset = 80) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number>(-1);
  const [searchOpen, setSearchOpenState] = useState(false);
  const [videoId, setVideoId] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const lockBody = useCallback((lock: boolean) => {
    document.body.style.overflow = lock ? "hidden" : "";
  }, []);

  const filterAndScroll = useCallback((f: FilterKey) => {
    setFilter(f);
    smoothScrollTo("menu", 80);
  }, []);

  const openItem = useCallback(
    (item: MenuItem) => {
      setActiveItem(item);
      lockBody(true);
    },
    [lockBody]
  );
  const closeItem = useCallback(() => {
    setActiveItem(null);
    lockBody(false);
  }, [lockBody]);

  const openGallery = useCallback(
    (i: number) => {
      setGalleryIndex(i);
      lockBody(true);
    },
    [lockBody]
  );
  const closeGallery = useCallback(() => {
    setGalleryIndex(-1);
    lockBody(false);
  }, [lockBody]);

  const setSearchOpen = useCallback(
    (v: boolean) => {
      setSearchOpenState(v);
      lockBody(v);
    },
    [lockBody]
  );

  const addToCart = useCallback((qty: number) => {
    setCartCount((c) => c + qty);
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      filter,
      setFilter,
      filterAndScroll,
      activeItem,
      openItem,
      closeItem,
      galleryIndex,
      openGallery,
      closeGallery,
      setGalleryIndex,
      searchOpen,
      setSearchOpen,
      videoId,
      setVideoId,
      cartCount,
      addToCart,
    }),
    [
      filter,
      filterAndScroll,
      activeItem,
      openItem,
      closeItem,
      galleryIndex,
      openGallery,
      closeGallery,
      searchOpen,
      setSearchOpen,
      videoId,
      cartCount,
      addToCart,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
