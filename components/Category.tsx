"use client";

import SectionHeader from "./SectionHeader";
import { CATEGORY_CARDS } from "@/lib/data";
import { useStore } from "@/context/StoreContext";

export default function Category() {
  const { filter, filterAndScroll } = useStore();

  return (
    <section id="category">
      <div className="container">
        <SectionHeader
          label="What We Offer"
          title={<>Browse by <span>Category</span></>}
          desc="From sizzling burgers to exotic world cuisines - find your favourite in our menu"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 justify-center">
          {CATEGORY_CARDS.map((c, i) => (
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
