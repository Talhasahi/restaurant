"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { useStore } from "@/context/StoreContext";

const INFO_ICONS = ["fa-map-marker-alt", "fa-phone-alt", "fa-envelope", "fa-clock"];

export default function Contact() {
  const { dict } = useStore();
  const t = dict.contactSection;

  const initial = { name: "", email: "", phone: "", subject: t.subjects[0], message: "" };

  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);

  const set = (k: keyof typeof initial, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setOk(true);
      setForm(initial);
      setTimeout(() => {
        document.getElementById("ctcOk")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 50);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-section">
      <div className="container">
        <SectionHeader
          label={t.label}
          title={<>{t.titleLead} <span>{t.titleHl}</span></>}
          desc={t.desc}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4" data-aos="fade-right">
            <div className="ctdark">
              <h4>{t.talk}</h4>
              <p className="ctsub">{t.talkSub}</p>
              {t.info.map((it, i) => (
                <div className="ctitem" key={it.label}>
                  <div className="cticon"><i className={`fas ${INFO_ICONS[i]}`} /></div>
                  <div className="ctinfo">
                    <strong>{it.label}</strong>
                    <span>{it.value}</span>
                  </div>
                </div>
              ))}
              <div className="ctsocrow">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8" data-aos="fade-left">
            <div className="form-card">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={submit}>
                <div>
                  <label className="flbl">{t.yourName}</label>
                  <input required type="text" className="fctrl" placeholder={t.phName}
                    value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.email}</label>
                  <input required type="email" className="fctrl" placeholder={t.phEmail}
                    value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.phone}</label>
                  <input type="tel" className="fctrl" placeholder={t.phPhone}
                    value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">{t.subject}</label>
                  <select className="fctrl" value={form.subject} onChange={(e) => set("subject", e.target.value)}>
                    {t.subjects.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="flbl">{t.message}</label>
                  <textarea required className="fctrl" rows={5} placeholder={t.phMessage}
                    value={form.message} onChange={(e) => set("message", e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-red" disabled={loading}>
                    {loading ? (
                      <><i className="fas fa-spinner fa-spin" /> {t.sending}</>
                    ) : (
                      <><i className="fas fa-paper-plane" /> {t.send}</>
                    )}
                  </button>
                </div>
              </form>
              {ok && (
                <div className="sucmsg" id="ctcOk">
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
