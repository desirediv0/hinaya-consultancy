import type { ReactNode } from "react";

type Props = {
  label: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  light?: boolean;
  className?: string;
};

export function SectionTitle({ label, title, text, center, light, className = "" }: Props) {
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      <p className={`label ${center ? "label-center" : ""} ${light ? "!text-gold" : ""}`}>{label}</p>
      <h2 className={`mt-4 text-3xl font-bold leading-tight md:text-[2.5rem] ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {text ? (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{text}</p>
      ) : null}
    </div>
  );
}
