import type { ReactNode } from "react";
import Link from "next/link";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  crumb: string;
  aside?: ReactNode;
};

export function PageHero({ eyebrow, title, text, crumb, aside }: Props) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
      <div
        className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="rise mb-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2 text-saffron-2">/</span>
          <span className="text-ink">{crumb}</span>
        </nav>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow rise" style={{ "--d": "60ms" } as React.CSSProperties}>
              {eyebrow}
            </p>
            <h1
              className="display rise mt-6 text-[2.75rem] sm:text-6xl lg:text-[5.25rem]"
              style={{ "--d": "120ms" } as React.CSSProperties}
            >
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p
              className="rise text-lg leading-relaxed text-ink-2"
              style={{ "--d": "220ms" } as React.CSSProperties}
            >
              {text}
            </p>
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}
