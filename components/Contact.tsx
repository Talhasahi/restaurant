"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const SUBJECTS = ["General Inquiry", "Catering & Events", "Feedback", "Partnership", "Media & Press"];

const INFO = [
  { icon: "fa-map-marker-alt", label: "Address", value: <>42 Flavor Street, Manhattan,<br />New York, NY 10001</> },
  { icon: "fa-phone-alt", label: "Phone", value: "+1 (800) 123-4567" },
  { icon: "fa-envelope", label: "Email", value: "hello@cafedelites.com" },
  { icon: "fa-clock", label: "Working Hours", value: "Wed - Sun: 9 AM - 11 PM" },
];

const initial = { name: "", email: "", phone: "", subject: SUBJECTS[0], message: "" };

export default function Contact() {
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
          label="Get In Touch"
          title={<>Contact <span>Us</span></>}
          desc="Have a question, feedback, or want to plan a special event? We'd love to hear from you."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4" data-aos="fade-right">
            <div className="ctdark">
              <h4>Let&apos;s Talk</h4>
              <p className="ctsub">We typically respond within 2 hours during business hours.</p>
              {INFO.map((it) => (
                <div className="ctitem" key={it.label}>
                  <div className="cticon"><i className={`fas ${it.icon}`} /></div>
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
                  <label className="flbl">Your Name *</label>
                  <input required type="text" className="fctrl" placeholder="John Doe"
                    value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Email Address *</label>
                  <input required type="email" className="fctrl" placeholder="you@email.com"
                    value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Phone Number</label>
                  <input type="tel" className="fctrl" placeholder="+1 (800) 000-0000"
                    value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
                <div>
                  <label className="flbl">Subject *</label>
                  <select className="fctrl" value={form.subject} onChange={(e) => set("subject", e.target.value)}>
                    {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="flbl">Message *</label>
                  <textarea required className="fctrl" rows={5} placeholder="Write your message here..."
                    value={form.message} onChange={(e) => set("message", e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-red" disabled={loading}>
                    {loading ? (
                      <><i className="fas fa-spinner fa-spin" /> Sending...</>
                    ) : (
                      <><i className="fas fa-paper-plane" /> Send Message</>
                    )}
                  </button>
                </div>
              </form>
              {ok && (
                <div className="sucmsg" id="ctcOk">
                  <i className="fas fa-check-circle" />
                  <p>Message sent! We&apos;ll reply within 2 hours.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
