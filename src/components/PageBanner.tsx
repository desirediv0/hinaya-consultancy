import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = { title: string; crumb: string; text?: string; image: string };

export function PageBanner({ title, crumb, text, image }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/95 via-navy-900/85 to-navy-800/60" />
      <div className="container-x py-20 md:py-28">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/75">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold" />
          <span className="text-gold">{crumb}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">{title}</h1>
        {text ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{text}</p> : null}
      </div>
    </section>
  );
}
