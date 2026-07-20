"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { type MenuItem } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

function MenuCard({ item, viewDetails }: { item: MenuItem; viewDetails: string }) {
  const { openItem } = useStore();
  const [liked, setLiked] = useState(false);

  return (
    <div className="mcard" onClick={() => openItem(item)}>
      <div className="mimg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.img} alt={item.title} />
        {item.badge && (
          <div className={`mbdg${item.badge.kind ? " " + item.badge.kind : ""}`}>
            {item.badge.kind !== "hot" || item.badge.text !== "Chef's Pick" ? (
              <>
                <i className="fas fa-star" /> {item.badge.text}
              </>
            ) : (
              item.badge.text
            )}
          </div>
        )}
        <div
          className={`mhrt${liked ? " liked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
        >
          <i className={liked ? "fas fa-heart" : "far fa-heart"} />
        </div>
      </div>
      <div className="mbody">
        <div className="mcat">{item.categoryLabel}</div>
        <div className="mtit">{item.title}</div>
        <div className="mdesc">{item.shortDesc}</div>
        <div className="mfoot">
          <div>
            <div className="mprice">
              {item.price} {item.oldPrice && <small>{item.oldPrice}</small>}
            </div>
            <div className="mstars">
              <i className="fas fa-star" /> <span className="cnt">({item.reviews})</span>
            </div>
          </div>
          <button
            className="madd"
            title={viewDetails}
            onClick={(e) => {
              e.stopPropagation();
              openItem(item);
            }}
          >
            <i className="fas fa-plus" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const { filter, setFilter, dict } = useStore();
  const t = dict.menu;
  const visible = t.items.filter((m) => filter === "all" || m.category === filter);

  return (
    <section id="menu">
      <div className="container">
        <SectionHeader label={t.label} title={<>{t.titleLead} <span>{t.titleHl}</span></>} />

        <div className="text-center mb-6" data-aos="fade-up">
          {t.filters.map((f) => (
            <button
              key={f.key}
              className={`filtbtn${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <div key={item.id} data-aos="fade-up">
              <MenuCard item={item} viewDetails={t.viewDetails} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#menu" className="btn-red" onClick={(e) => e.preventDefault()}>
            <i className="fas fa-th-large" />
            {t.viewFull}
          </a>
        </div>
      </div>
    </section>
  );
}
