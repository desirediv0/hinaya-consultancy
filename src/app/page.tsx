import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin, ReceiptText, UserRound, X } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FileTracker } from "@/components/FileTracker";
import { Marquee } from "@/components/Marquee";
import { SectionHeading } from "@/components/SectionHeading";
import { SituationTabs } from "@/components/SituationTabs";
import { StampBadge } from "@/components/StampBadge";
import {
  comparisons,
  homeFaqs,
  industries,
  processSteps,
  services,
  totalServiceCount,
  type Service,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const bento: { slug: string; span: string; tone: "dark" | "accent" | "light" | "plain" | "wide" }[] = [
  { slug: "statutory-approvals", span: "lg:col-span-7", tone: "dark" },
  { slug: "subsidies-incentives", span: "lg:col-span-5", tone: "accent" },
  { slug: "land-advisory", span: "lg:col-span-4", tone: "light" },
  { slug: "project-finance", span: "lg:col-span-4", tone: "plain" },
  { slug: "industrial-insurance", span: "lg:col-span-4", tone: "light" },
  { slug: "licences-registrations", span: "lg:col-span-12", tone: "wide" },
];

const toneClass = {
  dark: "on-dark bg-forest text-paper",
  accent: "bg-saffron text-ink",
  light: "bg-paper-2 text-ink",
  plain: "border border-line bg-paper text-ink",
  wide: "border border-line bg-paper text-ink",
};

function ServiceCard({ service, index, span, tone }: { service: Service; index: number; span: string; tone: keyof typeof toneClass }) {
  const Icon = service.icon;
  const dark = tone === "dark";
  const showChips = tone === "dark" || tone === "wide";
  return (
    <Link
      href={`/services#${service.slug}`}
      className={`reveal card-lift group relative flex ${tone === "wide" ? "min-h-[14rem]" : "min-h-[19rem]"} flex-col overflow-hidden rounded-[1.75rem] p-7 md:p-9 ${toneClass[tone]} ${span}`}
    >
      {dark ? <div className="blueprint-light absolute inset-0" aria-hidden="true" /> : null}
      <div className="relative flex items-start justify-between">
        <span
          className={`grid h-14 w-14 place-items-center rounded-2xl ${
            dark ? "bg-paper/10 text-saffron" : tone === "accent" ? "bg-ink text-saffron" : "bg-forest text-paper"
          }`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <span className="flex items-center gap-3">
          <span className={`font-mono text-xs ${dark ? "text-paper/50" : "text-ink/50"}`}>
            0{index + 1} / 0{services.length}
          </span>
          <span
            className={`grid h-11 w-11 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
              dark ? "bg-saffron text-ink" : tone === "accent" ? "bg-ink text-saffron" : "bg-ink text-paper"
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </span>
      </div>
      <div className={`relative mt-auto ${tone === "wide" ? "pt-6" : "pt-10"} ${tone === "wide" ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10" : ""}`}>
        <div className={tone === "wide" ? "lg:col-span-5" : ""}>
          <h3 className="display text-3xl md:text-4xl">{service.title}</h3>
          <p className={`mt-3 max-w-md leading-relaxed ${dark ? "text-paper/70" : "text-ink/70"}`}>{service.short}</p>
        </div>
        {showChips ? (
          <ul className={`mt-6 flex flex-wrap gap-2 ${tone === "wide" ? "lg:col-span-7 lg:mt-0 lg:justify-end" : ""}`}>
            {service.items.slice(0, tone === "wide" ? 9 : 8).map((it) => (
              <li
                key={it.name}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  dark ? "border-line-light text-paper/80" : "border-line text-ink-2"
                }`}
              >
                {it.name}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Link>
  );
}

export default function HomePage() {
  const roundedCount = Math.floor(totalServiceCount / 5) * 5;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <div
          className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_75%)]"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-saffron/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-mint/70 blur-[120px]"
        />

        <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow rise">Approvals · Subsidies · Finance — Gurugram, Haryana</p>
            <h1
              className="display rise mt-7 text-[3.1rem] sm:text-7xl xl:text-[6.1rem]"
              style={{ "--d": "80ms" } as React.CSSProperties}
            >
              From <em>land</em> to <em>licence,</em> one desk owns your file.
            </h1>
            <p
              className="rise mt-8 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl"
              style={{ "--d": "180ms" } as React.CSSProperties}
            >
              Hinaya Consultancy handles the approvals, government incentives, project finance and insurance that a
              new or growing unit needs. You deal with one person. We deal with the departments, banks and insurers
              behind it.
            </p>
            <div className="rise mt-10 flex flex-wrap gap-3" style={{ "--d": "260ms" } as React.CSSProperties}>
              <ButtonLink href="/contact">Discuss your project</ButtonLink>
              <Link href="/services" className="btn btn-outline">
                Explore services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul
              className="rise mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-3"
              style={{ "--d": "340ms" } as React.CSSProperties}
            >
              {[
                { icon: UserRound, t: "One relationship manager on every file" },
                { icon: ReceiptText, t: "Our fee and government charges shown separately" },
                { icon: MapPin, t: "Projects across Haryana and the NCR" },
              ].map(({ icon: I, t }) => (
                <li key={t} className="flex items-start gap-3 text-sm leading-snug text-ink-2">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-paper">
                    <I className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise relative lg:col-span-5" style={{ "--d": "300ms" } as React.CSSProperties}>
            <div className="relative mx-auto max-w-md lg:ml-auto">
              <FileTracker />
              <StampBadge size={128} className="absolute -bottom-12 -left-10 hidden sm:block" />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* PRACTICE AREAS */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="What we handle"
          title={
            <>
              Six practice areas. <em>One</em> accountable team.
            </>
          }
          text={`Land, approvals, incentives, finance, insurance and registrations are connected. A delay in one holds up the next. That's why we run them as a single project, with ${roundedCount}+ services under one roof.`}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12 md:gap-5">
          {bento.map((b, position) => {
            const service = services.find((s) => s.slug === b.slug)!;
            return (
              <ServiceCard
                key={b.slug}
                service={service}
                index={position}
                span={`${b.span} ${b.tone === "wide" ? "md:col-span-2" : ""}`}
                tone={b.tone}
              />
            );
          })}
        </div>
      </section>

      {/* SITUATIONS */}
      <section className="relative bg-paper-2 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Start where you are"
            title={
              <>
                Where is your project <em>right now?</em>
              </>
            }
            text="Most people come to us at one of these six moments. Pick the one closest to yours to see the questions we usually hear and how we help."
          />
          <div className="reveal mt-14">
            <SituationTabs />
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow">Why one desk</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Five consultants, <em>five excuses.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-2">
              When land, approvals, finance and subsidies sit with different people, gaps open up between them. Our
              job is to close those gaps before they cost you time or money.
            </p>
            <div className="mt-10 hidden lg:block">
              <StampBadge size={150} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="hidden grid-cols-2 gap-4 px-2 pb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted md:grid">
              <span>When the work is split</span>
              <span>With Hinaya</span>
            </div>
            <ul className="space-y-3">
              {comparisons.map((c, i) => (
                <li key={c.withUs} className="reveal grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
                  <div className="flex items-start gap-4 bg-paper p-5 md:p-6">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-muted">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <p className="leading-relaxed text-muted">{c.without}</p>
                  </div>
                  <div className="flex items-start gap-4 bg-mint/60 p-5 md:p-6">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-paper">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <p className="font-medium leading-relaxed text-forest">
                      <span className="mr-2 font-mono text-xs text-forest-3">0{i + 1}</span>
                      {c.withUs}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-3 md:px-5">
        <div className="on-dark grain relative overflow-hidden rounded-[2rem] bg-ink py-24 text-paper md:rounded-[2.75rem] md:py-32">
          <div className="blueprint-light absolute inset-0" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-forest-3/50 blur-[120px]"
          />
          <div className="container-x relative">
            <SectionHeading
              light
              eyebrow="How we work"
              title={
                <>
                  Six steps. <em>No surprises.</em>
                </>
              }
              text="Every engagement follows the same rhythm, so you always know what's happening, who is doing it and what comes next."
            />
            <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-line-light bg-line-light md:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((s, i) => (
                <li key={s.title} className="reveal group relative bg-ink p-8 transition-colors duration-300 hover:bg-forest md:p-10">
                  <span className="display block text-7xl text-saffron/90 transition-transform duration-500 group-hover:-translate-y-1">
                    0{i + 1}
                  </span>
                  <h3 className="mt-8 text-2xl font-medium">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/65">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              Built for the businesses that <em>build things.</em>
            </>
          }
          text={
            <>
              Each sector has its own approvals, its own incentives and its own sticking points. We know where they
              are.{" "}
              <Link href="/industries" className="font-medium text-forest underline decoration-saffron decoration-2 underline-offset-4">
                See all industries
              </Link>
            </>
          }
        />
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <li key={ind.slug} className="reveal">
                <Link
                  href={`/industries#${ind.slug}`}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-paper-2 text-forest transition-colors group-hover:bg-saffron group-hover:text-ink">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight className="h-5 w-5 opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-8 text-lg font-medium leading-snug">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted transition-colors group-hover:text-paper/60">
                    {ind.blurb}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow">Common questions</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Things people ask us <em>first.</em>
            </h2>
            <p className="mt-6 leading-relaxed text-ink-2">
              Can&apos;t find your question?{" "}
              <Link href="/contact" className="font-medium text-forest underline decoration-saffron decoration-2 underline-offset-4">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <div className="reveal lg:col-span-8">
            <Faq items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
