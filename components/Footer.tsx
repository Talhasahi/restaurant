"use client";

import { usePathname, useRouter } from "next/navigation";
import { scrollToId } from "@/lib/scroll";
import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { dict, lang } = useStore();
  const t = dict.footer;
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === `/${lang}`;

  const jump = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (onHome) scrollToId(href);
    else router.push(`/${lang}${href}`);
  };

  return (
    <footer>
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="fnm">
              Cafe <span>Delites</span>
            </div>
            <p className="fdesc">{t.desc}</p>
            <div className="fsoc">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              <a href="#" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
            </div>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <div className="ftit">{t.quickLinksTitle}</div>
            <ul className="flinks">
              {t.quickLinks.map((l) => (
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
            <div className="ftit">{t.ourMenuTitle}</div>
            <ul className="flinks">
              {t.ourMenu.map((l) => (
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
            <div className="ftit">{t.getInTouchTitle}</div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-map-marker-alt" /></div>
              <div className="fciinfo"><strong>{t.addressLabel}</strong>{t.addressValue}</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-phone-alt" /></div>
              <div className="fciinfo"><strong>{t.phoneLabel}</strong>{dict.contact.phone}</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-envelope" /></div>
              <div className="fciinfo"><strong>Email</strong>{dict.contact.email}</div>
            </div>
            <div className="fci">
              <div className="fciico"><i className="fas fa-clock" /></div>
              <div className="fciinfo"><strong>{t.hoursLabel}</strong>{t.hoursValue}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="fbot">
        <div className="container">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <p>
              &copy; 2026 <span>Cafe Delites</span>. {t.copyright}{" "}
              <span><i className="fas fa-heart" /></span>
            </p>
            <div>
              {t.legal.map((l) => (
                <a className="legal" href="#" key={l}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
