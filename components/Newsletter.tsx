"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = async () => {
    if (!email || !email.includes("@")) return;
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      /* ignore network errors for demo */
    }
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <section id="newsletter">
      <div className="nlbg" />
      <div className="container">
        <div className="nlw text-center" data-aos="zoom-in">
          <span className="slbl" style={{ color: "rgba(255,255,255,.7)" }}>Stay Connected</span>
          <h2 className="mb-3" style={{ color: "#fff" }}>
            Subscribe &amp; Get Exclusive <span style={{ color: "var(--secondary)" }}>Deals</span>
          </h2>
          <p className="mb-4" style={{ color: "rgba(255,255,255,.78)" }}>
            Get 15% off your first order plus early access to new menu items
          </p>
          <div className="nl-form-wrap">
            <input
              className="nlinput"
              type="email"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && subscribe()}
            />
            <button
              className="nlbtn"
              onClick={subscribe}
              style={done ? { background: "#4ade80", color: "#222" } : undefined}
            >
              {done ? "✓ Subscribed!" : (<><i className="fas fa-paper-plane mr-1" />Subscribe</>)}
            </button>
          </div>
          <p style={{ color: "rgba(255,255,255,.45)", fontSize: ".76rem", marginTop: 11 }}>
            <i className="fas fa-lock mr-1" />No spam, unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
