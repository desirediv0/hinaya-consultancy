import Image from "next/image";
import { Phone } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { images, site } from "@/lib/site";

type Props = { title?: string; text?: string };

export function CtaBand({
  title = "Planning a new unit, an expansion or stuck with a file?",
  text = "Tell us where your project stands. We will explain what applies to you, in what order, and roughly how long it will take.",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-800">
      <Image src={images.cta} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy-900/88" />
      <div className="container-x flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight !text-white md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink href="/contact">Request a Callback</ButtonLink>
          <a href={site.phoneHref} className="btn btn-outline-white">
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
