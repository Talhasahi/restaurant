import SectionHeader from "./SectionHeader";
import { TIMELINE } from "@/lib/data";

export default function History() {
  return (
    <section id="history">
      <div className="container">
        <SectionHeader
          label="Our Journey"
          title={<>A History of <span>Restaurant</span></>}
          desc="From humble beginnings to the city's most beloved restaurant - every chapter written with passion."
        />
        <div className="timeline" data-aos="fade-up">
          {TIMELINE.map((t) => (
            <div className="tli" key={t.year + t.title}>
              <div className="tl-left">
                <div className="tlyear">{t.year}</div>
                <h5>{t.title}</h5>
                <p>{t.text}</p>
              </div>
              <div className="tl-center">
                <div className="tldot" />
              </div>
              <div className="tl-right">
                <div className="tlyear">{t.year}</div>
                <h5>{t.title}</h5>
                <p>{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
