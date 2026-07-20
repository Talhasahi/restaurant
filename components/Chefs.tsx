import SectionHeader from "./SectionHeader";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function Chefs({ dict }: { dict: Dictionary }) {
  const t = dict.chefs;
  return (
    <section id="chefs">
      <div className="container">
        <SectionHeader label={t.label} title={<>{t.titleLead} <span>{t.titleHl}</span></>} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((c, i) => (
            <div key={c.name} data-aos="fade-up" data-aos-delay={i * 80}>
              <div className="chcard">
                <div className="chimg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.name} />
                  <div className="chsoc">
                    <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                    <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                    <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                  </div>
                </div>
                <div className="chbody">
                  <div className="chnm">{c.name}</div>
                  <div className="chrole">{c.role}</div>
                  <div className="chexp">{c.exp}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
