"use client";

import { GALLERY_ITEMS } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

export default function GalleryModal() {
  const { galleryIndex, closeGallery, setGalleryIndex } = useStore();
  const open = galleryIndex >= 0;
  const g = open ? GALLERY_ITEMS[galleryIndex] : null;

  const prev = () => setGalleryIndex((galleryIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  const next = () => setGalleryIndex((galleryIndex + 1) % GALLERY_ITEMS.length);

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
          <button className="gpclose" aria-label="Close" onClick={closeGallery}>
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
              Prev
            </button>
            <button onClick={next}>
              Next <i className="fas fa-chevron-right ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
