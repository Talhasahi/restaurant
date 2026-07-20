"use client";

import SectionHeader from "./SectionHeader";
import { useStore } from "@/context/StoreContext";

export default function Category() {
  const { filter, filterAndScroll, dict } = useStore();
  const t = dict.category;

  return (
    <section id="category">
      <div className="container">
        <SectionHeader
          label={t.label}
          title={<>{t.titleLead} <span>{t.titleHl}</span></>}
          desc={t.desc}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 justify-center">
          {t.cards.map((c, i) => (
            <div key={c.filter} data-aos="zoom-in" data-aos-delay={i * 70}>
              <div
                className={`catcard${filter === c.filter ? " active" : ""}`}
                onClick={() => filterAndScroll(c.filter)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="catimg" src={c.img} alt={c.name} />
                <div className="catnm">{c.name}</div>
                <div className="catct">{c.count}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
