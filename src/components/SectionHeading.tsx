import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, light, className = "" }: Props) {
  return (
    <div className={`reveal grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
        <h2 className={`display mt-5 text-4xl md:text-[3.5rem] ${light ? "on-dark text-paper" : ""}`}>{title}</h2>
      </div>
      {text ? (
        <div className={`text-lg leading-relaxed lg:col-span-5 ${light ? "text-paper/70" : "text-ink-2"}`}>{text}</div>
      ) : null}
    </div>
  );
}
