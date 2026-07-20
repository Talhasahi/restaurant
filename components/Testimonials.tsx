"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeader from "./SectionHeader";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <SectionHeader label="What People Say" title={<>Our Customers <span>Feedback</span></>} />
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
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="tescard">
                  <div className="tesq">&ldquo;</div>
                  <div className="tess">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i className="fas fa-star" key={i} />
                    ))}
                  </div>
                  <p className="testxt">{t.text}</p>
                  <div className="tesauth">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.img} alt={t.name} />
                    <div>
                      <div className="tesnm">{t.name}</div>
                      <div className="tesrl">{t.role}</div>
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
