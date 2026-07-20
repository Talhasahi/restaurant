"use client";

import { HOURS } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";

export default function Hours() {
  return (
    <section id="hours">
      <div className="hrsbg" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="slbl" style={{ color: "#a5d6bc" }}>Opening Hours</span>
          <h2 className="stitle" style={{ color: "#fff" }}>
            We&apos;re Open <span style={{ color: "var(--secondary)" }}>For You</span>
          </h2>
          <div className="sline" />
        </div>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="hrscard">
              {HOURS.map((row) => (
                <div className="hrsrow" key={row.day}>
                  <span className="hrsday">
                    <i className="fas fa-calendar-day mr-2" style={{ color: "var(--secondary)" }} />
                    {row.day}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className={`hdot ${row.open ? "on" : "off"}`} />
                    <span className="hrstime" style={row.open ? undefined : { color: "#ff6b6b" }}>
                      {row.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3" data-aos="zoom-in">
            <div className="hrscta">
              <i className="fas fa-truck-fast fa-2x mb-3" style={{ color: "rgba(255,255,255,.8)" }} />
              <h4>Order Online</h4>
              <p>Get hot food delivered in 25 minutes</p>
              <a
                href="#menu"
                className="btnw"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("#menu");
                }}
              >
                Order Now →
              </a>
            </div>
          </div>

          <div className="lg:col-span-4" data-aos="fade-left">
            <div className="hrscard">
              <h5
                style={{
                  color: "#fff",
                  marginBottom: 18,
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontSize: ".95rem",
                  fontWeight: 700,
                }}
              >
                <i className="fas fa-map-marker-alt mr-2" style={{ color: "var(--secondary)" }} />
                Find Us
              </h5>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-location-dot mr-2" style={{ color: "var(--secondary)" }} />
                  Address
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>42 Flavor Street, NY</span>
              </div>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-phone mr-2" style={{ color: "var(--secondary)" }} />
                  Phone
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>+1 (800) 123-4567</span>
              </div>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-envelope mr-2" style={{ color: "var(--secondary)" }} />
                  Email
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>hello@cafedelites.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
