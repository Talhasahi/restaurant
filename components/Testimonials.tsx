"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeader from "./SectionHeader";
import { useStore } from "@/context/StoreContext";

export default function Testimonials() {
  const { dict } = useStore();
  const t = dict.testimonials;
  return (
    <section id="testimonials">
      <div className="container">
        <SectionHeader label={t.label} title={<>{t.titleLead} <span>{t.titleHl}</span></>} />
        <div data-aos="fade-up">
          <Swiper
            className="tesSwiper"
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={22}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {t.items.map((item) => (
              <SwiperSlide key={item.name}>
                <div className="tescard">
                  <div className="tesq">&ldquo;</div>
                  <div className="tess">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i className="fas fa-star" key={i} />
                    ))}
                  </div>
                  <p className="testxt">{item.text}</p>
                  <div className="tesauth">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.img} alt={item.name} />
                    <div>
                      <div className="tesnm">{item.name}</div>
                      <div className="tesrl">{item.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
