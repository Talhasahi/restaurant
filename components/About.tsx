"use client";

import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";

const FEATURE_META = [
  { cls: "r", icon: "fa-leaf" },
  { cls: "y", icon: "fa-award" },
  { cls: "g", icon: "fa-shipping-fast" },
];

export default function About() {
  const { dict } = useStore();
  const t = dict.about;

  return (
    <section id="about">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="astack">
              <div className="aexp">
                <span className="anum">{t.yearsBadge}</span>
                <small>{t.yearsLabel[0]}<br />{t.yearsLabel[1]}</small>
              </div>
              <div className="amain">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/about1.jpg" alt="Restaurant" />
              </div>
              <div className="asm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/about2.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7" data-aos="fade-left">
            <span className="slbl">{t.label}</span>
            <h2 className="stitle text-left">
              {t.titleLead}
              <br />
              <span>{t.titleHl}</span>
            </h2>
            <div className="sline lft" />
            <p className="sdesc mb-6">{t.desc}</p>
            <div className="mb-6">
              {t.features.map((f, i) => (
                <div className="fti" key={f.title}>
                  <div className={`ftico ${FEATURE_META[i].cls}`}>
                    <i className={`fas ${FEATURE_META[i].icon}`} />
                  </div>
                  <div>
                    <h6>{f.title}</h6>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#menu"
              className="btn-red"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#menu");
              }}
            >
              <i className="fas fa-book-open" />
              {t.viewMenu}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
