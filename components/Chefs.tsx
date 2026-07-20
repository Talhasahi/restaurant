import SectionHeader from "./SectionHeader";
import { CHEFS } from "@/lib/data";

export default function Chefs() {
  return (
    <section id="chefs">
      <div className="container">
        <SectionHeader label="The Culinary Team" title={<>Meet Our Expert <span>Chefs</span></>} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHEFS.map((c, i) => (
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
