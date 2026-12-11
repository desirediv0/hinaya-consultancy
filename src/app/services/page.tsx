import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, FilePenLine, MessagesSquare, ReceiptIndianRupee } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { services, totalServiceCount } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Land advisory, CLU and building plan approvals, CTE/CTO, Fire NOC, factory licences, MSME subsidies, project reports, bank finance, industrial insurance and business registrations in Haryana.",
  alternates: { canonical: "/services" },
};

const fees = [
  {
    icon: MessagesSquare,
    title: "Conversation first",
    text: "We start with a call to understand your project. You're under no obligation to go further.",
  },
  {
    icon: FilePenLine,
    title: "Written quote",
    text: "Scope, exclusions, timelines and our professional fee, all in writing before any work begins.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Government charges at actuals",
    text: "Statutory fees and department charges are listed separately and billed at actuals.",
  },
];

export default function ServicesPage() {
  const count = Math.floor(totalServiceCount / 5) * 5;
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        title={
          <>
            What your unit needs from the <em>government,</em> the bank and the insurer.
          </>
        }
        text={`${count}+ services across ${services.length} practice areas. Pick one, or let us run the whole project. Either way you get one point of contact and a written plan.`}
      />

      {/* Sticky category nav */}
      <div className="sticky top-[4.9rem] z-30 border-y border-line bg-paper/85 backdrop-blur-xl md:top-[5.4rem]">
        <nav aria-label="Service categories" className="container-x">
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-3">
            {services.map((s, i) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink-2 transition-colors hover:bg-ink hover:text-paper"
                >
                  <span className="font-mono text-[0.65rem] text-saffron-2">0{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {services.map((s, i) => {
        const Icon = s.icon;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`scroll-mt-40 py-20 md:py-28 ${i % 2 === 1 ? "bg-paper-2" : ""}`}
            aria-labelledby={`${s.slug}-title`}
          >
            <div className="container-x grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="reveal lg:sticky lg:top-44">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-paper">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      Practice area 0{i + 1}
                    </span>
                  </div>
                  <h2 id={`${s.slug}-title`} className="display mt-8 text-4xl md:text-[3.25rem]">
                    {s.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-2">{s.intro}</p>
                  <div className="mt-8 flex gap-4 rounded-2xl bg-mint/70 p-5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-paper">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <p className="leading-relaxed text-forest">
                      <span className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-forest-3">
                        What you get
                      </span>
                      {s.outcome}
                    </p>
                  </div>
                  <Link href="/contact" className="btn btn-dark mt-8">
                    <span>Ask about {s.title.toLowerCase()}</span>
                    <span className="btn-icon">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>

              <ul className="lg:col-span-7">
                {s.items.map((item, j) => (
                  <li
                    key={item.name}
                    className="reveal group grid grid-cols-[auto_1fr] gap-x-5 border-b border-line py-6 first:border-t md:grid-cols-[3rem_1fr_auto] md:py-7"
                  >
                    <span className="pt-1 font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}.{String(j + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-medium transition-colors group-hover:text-forest-3 md:text-2xl">
                        {item.name}
                      </h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-ink-2">{item.desc}</p>
                    </div>
                    <span className="hidden h-10 w-10 place-items-center self-center rounded-full border border-line opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:opacity-100 md:grid">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {/* FEES */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="How fees work"
            title={
              <>
                Clear on cost <em>before</em> we start.
              </>
            }
            text="You'll never be surprised by an invoice. Here's how every engagement is priced."
          />
          <ol className="mt-14 grid gap-4 md:grid-cols-3">
            {fees.map((f, i) => {
              const Icon = f.icon;
              return (
                <li key={f.title} className="reveal card-lift relative rounded-[1.5rem] border border-line bg-paper p-8">
                  <span className="display absolute right-7 top-5 text-6xl text-paper-3">0{i + 1}</span>
                  <Icon className="relative h-7 w-7 text-forest-3" strokeWidth={1.6} />
                  <h3 className="relative mt-10 text-2xl font-medium">{f.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-ink-2">{f.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Not sure which service <em>you need?</em>
          </>
        }
        text="That's normal. Tell us about the site and what you plan to do there, and we'll work out the list for you."
      />
    </>
  );
}
