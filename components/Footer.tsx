"use client";

import { scrollToId } from "@/lib/scroll";

const QUICK_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#menu", label: "Our Menu" },
  { href: "#reservation", label: "Reservation" },
  { href: "#blog", label: "Blog" },
  { href: "#contact-section", label: "Contact" },
];

const MENU_LINKS = ["Burgers", "Pizza", "Fried Chicken", "Wraps & Rolls", "Pasta", "Desserts"];

export default function Footer() {
  const jump = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    scrollToId(href);
  };

  return (
    <footer>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="fnm">
              Cafe <span>Delites</span>
            </div>
            <p className="fdesc">
              We bring the world&apos;s finest flavors together in a fast, friendly, and affordable
              experience. Every meal crafted with love.
            </p>
            <div className="fsoc">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              <a href="#" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
            </div>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <div className="ftit">Quick Links</div>
            <ul className="flinks">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={(e) => jump(e, l.href)}>
                    <i className="fas fa-chevron-right" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <div className="ftit">Our Menu</div>
            <ul className="flinks">
              {MENU_LINKS.map((l) => (
                <li key={l}>
                  <a href="#menu" onClick={(e) => jump(e, "#menu")}>
                    <i className="fas fa-chevron-right" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="ftit">Get In Touch</div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-map-marker-alt" /></div>
              <div className="fciinfo"><strong>Address</strong>42 Flavor Street, Manhattan, NY 10001</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-phone-alt" /></div>
              <div className="fciinfo"><strong>Phone</strong>+1 (800) 123-4567</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-envelope" /></div>
              <div className="fciinfo"><strong>Email</strong>hello@cafedelites.com</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-clock" /></div>
              <div className="fciinfo"><strong>Hours</strong>Wed - Sun: 09 AM - 11 PM</div>
            </div>
          </div>
        </div>
      </div>

      <div className="fbot">
        <div className="container">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <p>
              &copy; 2026 <span>Cafe Delites</span>. All Rights Reserved. Made with{" "}
              <span><i className="fas fa-heart" /></span>
            </p>
            <div>
              <a className="legal" href="#">Privacy Policy</a>
              <a className="legal" href="#">Terms</a>
              <a className="legal" href="#">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
