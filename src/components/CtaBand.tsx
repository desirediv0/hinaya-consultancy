import { Phone } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { site } from "@/lib/site";
import { StampBadge } from "./StampBadge";

type Props = { title?: React.ReactNode; text?: string };

export function CtaBand({
  title = (
    <>
      Have a plot, a plan or a <em>stuck file?</em>
    </>
  ),
  text = "Tell us where your project stands. We'll come back with what applies to you, in what order, and roughly how long it will take.",
}: Props) {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="reveal on-dark grain relative overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-paper md:rounded-[2.5rem] md:px-14 md:py-20">
        <div className="blueprint-light absolute inset-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-saffron/25 blur-3xl"
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow eyebrow-light">Start a conversation</p>
            <h2 className="display mt-5 text-4xl md:text-6xl">{title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="accent">
                Request a callback
              </ButtonLink>
              <a href={site.phoneHref} className="btn btn-outline-light">
                <Phone className="h-4 w-4" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="hidden justify-center lg:col-span-4 lg:flex">
            <StampBadge size={220} dark />
          </div>
        </div>
      </div>
    </section>
  );
}
