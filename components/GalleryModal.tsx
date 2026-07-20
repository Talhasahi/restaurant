"use client";

import { useStore } from "@/context/StoreContext";

export default function GalleryModal() {
  const { galleryIndex, closeGallery, setGalleryIndex, dict } = useStore();
  const items = dict.gallery.items;
  const open = galleryIndex >= 0;
  const g = open ? items[galleryIndex] : null;

  const prev = () => setGalleryIndex((galleryIndex - 1 + items.length) % items.length);
  const next = () => setGalleryIndex((galleryIndex + 1) % items.length);

  return (
    <div
      id="galPop"
      className={open ? "open" : ""}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeGallery();
      }}
    >
      {g && (
        <div className="gpbox">
          <button className="gpclose" aria-label={dict.common.close} onClick={closeGallery}>
            <i className="fas fa-times" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.img} alt={g.title} />
          <div className="gpcap">
            <h5>{g.title}</h5>
            <p>{g.desc}</p>
          </div>
          <div className="gpnav">
            <button onClick={prev}>
              <i className="fas fa-chevron-left mr-1" />
              {dict.common.prev}
            </button>
            <button onClick={next}>
              {dict.common.next} <i className="fas fa-chevron-right ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
