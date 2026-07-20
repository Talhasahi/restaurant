"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const GUESTS = ["1 Person", "2 People", "3 - 4 People", "5 - 6 People", "7 -10 People", "10+ People"];
const TIMES = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
  "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM",
];

const INFO = [
  { icon: "fa-clock", label: "Opening Hours", value: "Wed - Sun, 9 AM - 11 PM" },
  { icon: "fa-phone-alt", label: "Call for Booking", value: "+1 (800) 123-4567" },
  { icon: "fa-users", label: "Group Dining", value: "Special menus for 10+ guests" },
  { icon: "fa-map-marker-alt", label: "Location", value: "42 Flavor Street, NY" },
];

const initial = {
  name: "",
  phone: "",
  email: "",
  guests: GUESTS[0],
  date: "",
  time: TIMES[0],
  requests: "",
};

export default function Reservation() {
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
          label="Book a Table"
          title={<>Make a <span>Reservation</span></>}
          desc="Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-aos="fade-right">
            <div className="res-info">
              <h4>Contact Info</h4>
              <p className="rsub">We&apos;re happy to help you plan the perfect dining experience.</p>
              <div className="flex flex-col gap-3">
                {INFO.map((it) => (
                  <div className="flex items-center gap-3" key={it.label}>
                    <div className="res-ico"><i className={`fas ${it.icon}`} /></div>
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
                  <label className="flbl">Full Name *</label>
                  <input required type="text" className="fctrl" placeholder="John Doe"
                    value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Phone Number *</label>
                  <input required type="tel" className="fctrl" placeholder="+1 (800) 000-0000"
                    value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Email Address *</label>
                  <input required type="email" className="fctrl" placeholder="you@email.com"
                    value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Number of Guests *</label>
                  <select className="fctrl" value={form.guests} onChange={(e) => set("guests", e.target.value)}>
                    {GUESTS.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="flbl">Date *</label>
                  <input required type="date" className="fctrl"
                    value={form.date} onChange={(e) => set("date", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Time *</label>
                  <select className="fctrl" value={form.time} onChange={(e) => set("time", e.target.value)}>
                    {TIMES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="flbl">Special Requests</label>
                  <textarea className="fctrl" rows={3} placeholder="Allergies, dietary needs, special occasions..."
                    value={form.requests} onChange={(e) => set("requests", e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-red w-full justify-center" disabled={loading}>
                    {loading ? (
                      <><i className="fas fa-spinner fa-spin" /> Booking...</>
                    ) : (
                      <><i className="fas fa-calendar-check" /> Confirm Reservation</>
                    )}
                  </button>
                </div>
              </form>
              {ok && (
                <div className="sucmsg" id="resOk">
                  <i className="fas fa-check-circle" />
                  <p>Table reserved! We&apos;ll confirm via email shortly.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
