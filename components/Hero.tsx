"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";

function StatNumber({ value }: { value: string }) {
  const num = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, "");
  // Render the final value on the server (SEO / no-JS); animate on the client.
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (isNaN(num)) return;
    const el = ref.current;
    if (!el) return;
    setDisplay("0" + suffix);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(num / 55);
          const iv = setInterval(() => {
            start += step;
            if (start >= num) {
              start = num;
              clearInterval(iv);
            }
            setDisplay(start + suffix);
          }, 1400 / 55);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [num, suffix]);

  // split trailing non-digits into <em> like the original ("+", "yr")
  const match = display.match(/^(\d+)(.*)$/);
  return (
    <span className="snum" ref={ref}>
      {match ? (
        <>
          {match[1]}
          <em>{match[2]}</em>
        </>
      ) : (
        display
      )}
    </span>
  );
}

export default function Hero() {
  const { setVideoId, dict } = useStore();
  const t = dict.hero;

  return (
    <section id="hero">
      <div className="hs hs1" />
      <div className="hs hs2" />
      <div className="hbgtxt">{t.bgText}</div>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center" style={{ minHeight: "88vh" }}>
          <div>
            <div className="hbadge">
              <div className="hbi"><i className="fas fa-star" /></div>
              <span>{t.badge}</span>
            </div>
            <h1 className="htitle">
              {t.titleLead} <span className="hl">{t.titleHl}</span>
              <br />
              {t.titleTail}
            </h1>
            <p className="hdesc">{t.desc}</p>
            <div className="flex flex-wrap gap-3 mb-2">
              <a
                href="#menu"
                className="btn-red"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("#menu");
                }}
              >
                <i className="fas fa-utensils" />
                {t.exploreMenu}
              </a>
              <button
                type="button"
                className="btn-play"
                onClick={() => setVideoId("RXv_uIN6e-Y")}
              >
                <div className="pico"><i className="fas fa-play" /></div>
                <span>{t.watchStory}</span>
              </button>
            </div>
            <div className="hstats">
              {t.stats.map((s, i) => (
                <Fragment key={s.label}>
                  <div className="hstat">
                    <StatNumber value={s.num} />
                    <small>{s.label}</small>
                  </div>
                  {i < t.stats.length - 1 && <div className="sdiv" />}
                </Fragment>
              ))}
            </div>
          </div>

          <div style={{ position: "relative", textAlign: "center" }}>
            <div className="hcircle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/banner-img.jpg" alt="Burger" />
            </div>
            <div className="fcard fc1">
              <div className="fcoi r"><i className="fas fa-fire" /></div>
              <div>
                <span className="fcnum">{t.cardHotDeal}</span>
                <span className="fcsm">{t.cardHotDealSub}</span>
              </div>
            </div>
            <div className="fcard fc2">
              <div className="fcoi y"><i className="fas fa-star" /></div>
              <div>
                <span className="fcnum">4.9/5</span>
                <span className="fcsm">{t.cardReviews}</span>
              </div>
            </div>
            <div className="fcard fc3">
              <div className="fcoi g"><i className="fas fa-clock" /></div>
              <div>
                <span className="fcnum">{t.cardFast}</span>
                <span className="fcsm">{t.cardFastSub}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
