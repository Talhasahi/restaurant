"use client";

import SectionHeader from "./SectionHeader";
import { useStore } from "@/context/StoreContext";

export default function Gallery() {
  const { openGallery, dict } = useStore();
  const t = dict.gallery;

  return (
    <section id="gallery">
      <div className="container">
        <SectionHeader label={t.label} title={<>{t.titleLead} <span>{t.titleHl}</span></>} />
        <div className="ggrid" data-aos="fade-up">
          {t.items.map((g, i) => (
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
