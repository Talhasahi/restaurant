"use client";

import { useEffect, useRef, useState } from "react";
import { SEARCH_CATEGORIES, TRENDING_SEARCHES, type FilterKey } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, filterAndScroll } = useStore();
  const [term, setTerm] = useState("");
  const [activeCat, setActiveCat] = useState<FilterKey>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 220);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  const pickCategory = (cat: FilterKey) => {
    setActiveCat(cat);
    setSearchOpen(false);
    setTimeout(() => filterAndScroll(cat), 300);
  };

  return (
    <div id="searchOv" className={searchOpen ? "open" : ""} onClick={(e) => {
      if (e.target === e.currentTarget) setSearchOpen(false);
    }}>
      <button className="sovclose" aria-label="Close search" onClick={() => setSearchOpen(false)}>
        <i className="fas fa-times" />
      </button>
      <div className="sovbox">
        <h4>What are you craving today?</h4>
        <div className="sovinput">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search burgers, pizza, chicken..."
            autoComplete="off"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <button aria-label="Search"><i className="fas fa-search" /></button>
        </div>

        <div className="sovcats">
          {SEARCH_CATEGORIES.map((c) => (
            <div
              key={c.cat + c.label}
              className={`sovcat${activeCat === c.cat ? " active" : ""}`}
              onClick={() => pickCategory(c.cat)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" width={26} height={26} />
              {c.label}
            </div>
          ))}
        </div>

        <div className="sovtrend">
          <p>
            <i className="fas fa-fire mr-1" style={{ color: "var(--secondary)" }} />
            Trending Searches
          </p>
          {TRENDING_SEARCHES.map((t) => (
            <span key={t} className="ttag" onClick={() => { setTerm(t); inputRef.current?.focus(); }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
