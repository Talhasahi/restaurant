import { MARQUEE_ITEMS } from "@/lib/data";

export default function Marquee() {
  // duplicate the list so the -50% translate loops seamlessly
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="mqsec">
      <div className="mqtrack">
        {items.map((item, i) => (
          <div className="mqitem" key={i}>
            <i className="fas fa-circle" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
