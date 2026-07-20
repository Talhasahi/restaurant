import type { ReactNode } from "react";

interface Props {
  label: string;
  title: ReactNode;
  desc?: ReactNode;
  descMaxWidth?: number;
}

// Centered section heading used across most sections.
export default function SectionHeader({ label, title, desc, descMaxWidth = 480 }: Props) {
  return (
    <div className="text-center mb-12" data-aos="fade-up">
      <span className="slbl">{label}</span>
      <h2 className="stitle">{title}</h2>
      <div className="sline" />
      {desc && (
        <p className="sdesc mx-auto" style={{ maxWidth: descMaxWidth }}>
          {desc}
        </p>
      )}
    </div>
  );
}
