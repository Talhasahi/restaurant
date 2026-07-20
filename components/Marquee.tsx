export default function Marquee({ items }: { items: string[] }) {
  // duplicate the list so the -50% translate loops seamlessly
  const loop = [...items, ...items];
  return (
    <div className="mqsec">
      <div className="mqtrack">
        {loop.map((item, i) => (
          <div className="mqitem" key={i}>
            <i className="fas fa-circle" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
