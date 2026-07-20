"use client";

import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";

export default function Hours() {
  const { dict } = useStore();
  const t = dict.hours;

  return (
    <section id="hours">
      <div className="hrsbg" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="slbl" style={{ color: "#a5d6bc" }}>{t.label}</span>
          <h2 className="stitle" style={{ color: "#fff" }}>
            {t.titleLead} <span style={{ color: "var(--secondary)" }}>{t.titleHl}</span>
          </h2>
          <div className="sline" />
        </div>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="hrscard">
              {t.rows.map((row) => (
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
              <h4>{t.orderOnline}</h4>
              <p>{t.orderOnlineDesc}</p>
              <a
                href="#menu"
                className="btnw"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("#menu");
                }}
              >
                {t.orderNow}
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
                {t.findUs}
              </h5>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-location-dot mr-2" style={{ color: "var(--secondary)" }} />
                  {t.addressLabel}
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>{dict.contact.address}</span>
              </div>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-phone mr-2" style={{ color: "var(--secondary)" }} />
                  {t.phoneLabel}
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>{dict.contact.phone}</span>
              </div>
              <div className="hrsrow">
                <span className="hrsday">
                  <i className="fas fa-envelope mr-2" style={{ color: "var(--secondary)" }} />
                  {t.emailLabel}
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>{dict.contact.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
