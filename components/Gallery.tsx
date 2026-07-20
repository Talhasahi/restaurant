"use client";

import SectionHeader from "./SectionHeader";
import { GALLERY_ITEMS } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

export default function Gallery() {
  const { openGallery } = useStore();

  return (
    <section id="gallery">
      <div className="container">
        <SectionHeader label="Food Showcase" title={<>Let&apos;s See Our <span>Fast Food</span></>} />
        <div className="ggrid" data-aos="fade-up">
          {GALLERY_ITEMS.map((g, i) => (
            <div className="gitem" key={g.title} onClick={() => openGallery(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.img} alt={g.title} />
              <div className="gover">
                <span>
                  <i className="fas fa-expand-alt" /> {g.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
