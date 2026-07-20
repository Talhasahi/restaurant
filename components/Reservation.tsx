"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { useStore } from "@/context/StoreContext";

const TIMES = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
  "18:00", "19:00", "20:00", "21:00", "22:00",
];
const INFO_ICONS = ["fa-clock", "fa-phone-alt", "fa-users", "fa-map-marker-alt"];

export default function Reservation() {
  const { dict } = useStore();
  const t = dict.reservation;

  const initial = {
    name: "",
    phone: "",
    email: "",
    guests: t.guests[0],
    date: "",
    time: TIMES[0],
    requests: "",
  };

  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);

  const set = (k: keyof typeof initial, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setOk(true);
      setForm(initial);
      setTimeout(() => {
        document.getElementById("resOk")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 50);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="reservation">
      <div className="container">
        <SectionHeader
          label={t.label}
          title={<>{t.titleLead} <span>{t.titleHl}</span></>}
          desc={t.desc}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-aos="fade-right">
            <div className="res-info">
              <h4>{t.contactInfo}</h4>
              <p className="rsub">{t.contactSub}</p>
              <div className="flex flex-col gap-3">
                {t.info.map((it, i) => (
                  <div className="flex items-center gap-3" key={it.label}>
                    <div className="res-ico"><i className={`fas ${INFO_ICONS[i]}`} /></div>
                    <div>
                      <strong>{it.label}</strong>
                      <span className="rval">{it.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8" data-aos="fade-left">
            <div className="form-card">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={submit}>
                <div>
                  <label className="flbl">{t.fullName}</label>
                  <input required type="text" className="fctrl" placeholder={t.phName}
                    value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.phone}</label>
                  <input required type="tel" className="fctrl" placeholder={t.phPhone}
                    value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.email}</label>
                  <input required type="email" className="fctrl" placeholder={t.phEmail}
                    value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.numGuests}</label>
                  <select className="fctrl" value={form.guests} onChange={(e) => set("guests", e.target.value)}>
                    {t.guests.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="flbl">{t.date}</label>
                  <input required type="date" className="fctrl"
                    value={form.date} onChange={(e) => set("date", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.time}</label>
                  <select className="fctrl" value={form.time} onChange={(e) => set("time", e.target.value)}>
                    {TIMES.map((time) => <option key={time}>{time}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="flbl">{t.specialRequests}</label>
                  <textarea className="fctrl" rows={3} placeholder={t.phRequests}
                    value={form.requests} onChange={(e) => set("requests", e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-red w-full justify-center" disabled={loading}>
                    {loading ? (
                      <><i className="fas fa-spinner fa-spin" /> {t.booking}</>
                    ) : (
                      <><i className="fas fa-calendar-check" /> {t.confirm}</>
                    )}
                  </button>
                </div>
              </form>
              {ok && (
                <div className="sucmsg" id="resOk">
                  <i className="fas fa-check-circle" />
                  <p>{t.success}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
