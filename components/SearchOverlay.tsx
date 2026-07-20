"use client";

import { useEffect, useRef, useState } from "react";
import { type FilterKey } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, filterAndScroll, dict } = useStore();
  const t = dict.search;
  const [term, setTerm] = useState("");
  const [activeCat, setActiveCat] = useState<FilterKey>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 220);
      return () => clearTimeout(timer);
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
      <button className="sovclose" aria-label={dict.common.close} onClick={() => setSearchOpen(false)}>
        <i className="fas fa-times" />
      </button>
      <div className="sovbox">
        <h4>{t.craving}</h4>
        <div className="sovinput">
          <input
            ref={inputRef}
            type="text"
            placeholder={t.placeholder}
            autoComplete="off"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <button aria-label={dict.common.search}><i className="fas fa-search" /></button>
        </div>

        <div className="sovcats">
          {t.categories.map((c) => (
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
            {t.trendingTitle}
          </p>
          {t.trending.map((item) => (
            <span key={item} className="ttag" onClick={() => { setTerm(item); inputRef.current?.focus(); }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
