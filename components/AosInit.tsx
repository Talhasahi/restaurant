"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Initializes the "Animate On Scroll" library once on the client.
export default function AosInit() {
  useEffect(() => {
    AOS.init({ duration: 680, once: true, offset: 55 });
  }, []);
  return null;
}
