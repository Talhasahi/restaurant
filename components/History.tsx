import SectionHeader from "./SectionHeader";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function History({ dict }: { dict: Dictionary }) {
  const t = dict.history;
  return (
    <section id="history">
      <div className="container">
        <SectionHeader
          label={t.label}
          title={<>{t.titleLead} <span>{t.titleHl}</span></>}
          desc={t.desc}
        />
        <div className="timeline" data-aos="fade-up">
          {t.timeline.map((item) => (
            <div className="tli" key={item.year + item.title}>
              <div className="tl-left">
                <div className="tlyear">{item.year}</div>
                <h5>{item.title}</h5>
                <p>{item.text}</p>
              </div>
              <div className="tl-center">
                <div className="tldot" />
              </div>
              <div className="tl-right">
                <div className="tlyear">{item.year}</div>
                <h5>{item.title}</h5>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
