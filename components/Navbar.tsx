"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";
import LanguageSwitcher from "./LanguageSwitcher";

const SECTION_IDS = ["hero", "about", "menu", "chefs", "reservation", "testimonials", "contact-section"];

export default function Navbar() {
  const { setSearchOpen, filterAndScroll, dict, lang } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // scroll-spy: find the section currently in view
      for (const id of SECTION_IDS) {
        const sec = document.getElementById(id);
        if (!sec) continue;
        const top = sec.offsetTop - 110;
        const bot = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bot) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    // Off the homepage the section ids don't exist, so route to the localized home + hash.
    if (!onHome) {
      router.push(`/${lang}${href}`);
      return;
    }
    setTimeout(() => scrollToId(href), 50);
  };

  return (
    <nav className={scrolled ? "scrolled" : ""} id="nav">
      <div className="container flex items-center flex-wrap justify-between py-0">
        <a
          className="navbar-brand"
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
        >
          <div className="blogo">
            <div className="bico">
              <i className="fas fa-mug-hot" />
            </div>
            <div>
              <div className="bname">
                Cafe <span>Delites</span>
              </div>
              <div className="bsub">Cafe &amp; Restaurant</div>
            </div>
          </div>
        </a>

        <button
          className="nav-toggler"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <i className="fas fa-bars" style={{ color: "var(--primary)", fontSize: "1.35rem" }} />
        </button>

        <div className={`nav-collapse${mobileOpen ? " open" : ""} lg:flex lg:items-center lg:flex-1 lg:justify-between`}>
          <ul className="nav-menu mx-auto">
            {dict.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  className={`nav-link${active === link.href.slice(1) ? " active" : ""}`}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions flex items-center gap-1">
            <LanguageSwitcher />
            <button id="navSearchBtn" title={dict.common.search} onClick={() => setSearchOpen(true)}>
              <i className="fas fa-search" />
            </button>
            <a
              href="#menu"
              className="nav-cta"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                if (!onHome) {
                  router.push(`/${lang}#menu`);
                  return;
                }
                filterAndScroll("all");
              }}
            >
              <i className="fas fa-shopping-bag mr-1" />
              {dict.nav.orderNow}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
