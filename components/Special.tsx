"use client";

import { useEffect, useState } from "react";
import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Special() {
  const { dict } = useStore();
  const t = dict.special;
  const [time, setTime] = useState({ h: 8, m: 45, s: 30 });

  useEffect(() => {
    const iv = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) {
          s = 59;
          m--;
        }
        if (m < 0) {
          m = 59;
          h--;
        }
        if (h < 0) {
          h = 8;
          m = 45;
          s = 30;
        }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="special">
      <div className="spbg" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <div className="sptag">
              <i className="fas fa-bolt mr-1" />
              {t.tag}
            </div>
            <h2 className="sptitle">
              {t.titleLine1}
              <br />
              {t.titleLine2}
              <br />
              <span>{t.titleHl}</span> {t.titleLine3}
            </h2>
            <p className="spdesc">{t.desc}</p>
            <div className="cdwrap">
              <div className="cditem">
                <span className="cdnum">{pad(time.h)}</span>
                <span className="cdlbl">{t.hours}</span>
              </div>
              <div className="cditem">
                <span className="cdnum">{pad(time.m)}</span>
                <span className="cdlbl">{t.minutes}</span>
              </div>
              <div className="cditem">
                <span className="cdnum">{pad(time.s)}</span>
                <span className="cdlbl">{t.seconds}</span>
              </div>
            </div>
            <a
              href="#menu"
              className="btn-red"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#menu");
              }}
            >
              <i className="fas fa-shopping-cart" />
              {t.grabDeal}
            </a>
          </div>
          <div data-aos="fade-left">
            <div className="spimgw">
              <div className="spglow" />
              <div className="sppbdg">
                <span className="old">$24.99</span>
                <span className="np">$17.49</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/off-img.jpg" alt="Special Burger" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
