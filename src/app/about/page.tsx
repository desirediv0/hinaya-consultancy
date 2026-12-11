import type { Metadata } from "next";
import { Building, Compass, Factory, Handshake, Landmark, ListOrdered, Repeat, Rocket, UserRoundCheck, Eye } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { StampBadge } from "@/components/StampBadge";
import { processSteps, services, site, totalServiceCount } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hinaya Consultancy is a Gurugram-based consultancy that brings land advisory, statutory approvals, subsidies, project finance and insurance under one accountable team.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: UserRoundCheck,
    title: "Ownership",
    text: "One named person answers for your file from start to finish. If something is running late, you know who to call, and they already know why.",
  },
  {
    icon: ListOrdered,
    title: "Sequence",
    text: "Approvals, loans and subsidies depend on each other. We plan the order before anything is filed, so nothing needs to be done twice.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Written scope, written timelines. Our professional fee and government charges are always shown separately.",
  },
  {
    icon: Repeat,
    title: "Continuity",
    text: "Consents expire, claims recur and units expand. We stay with you long after the first certificate is issued.",
  },
];

const clients = [
  { icon: Rocket, title: "First-time promoters", text: "Setting up a first unit and want the order of things right from day one." },
  { icon: Factory, title: "Growing MSMEs", text: "Adding capacity, machinery or a new product line, and the approvals that come with it." },
  { icon: Compass, title: "Established manufacturers", text: "Running plants with renewals, claims and insurance to keep on track." },
  { icon: Building, title: "Developers & landowners", text: "Planning industrial parks, warehouses, colonies or commercial projects." },
  { icon: Handshake, title: "CAs & bankers", text: "Looking for a dependable partner on approvals and subsidies for their own clients." },
];

export default function AboutPage() {
  const glance = [
    { k: "Office", v: "Sector 102, Gurugram" },
    { k: "Working across", v: "Haryana & the NCR" },
    { k: "Practice areas", v: String(services.length) },
    { k: "Services", v: `${Math.floor(totalServiceCount / 5) * 5}+` },
    { k: "On every file", v: "1 relationship manager" },
    { k: "First step", v: "A conversation, no paperwork" },
  ];

  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Hinaya"
        title={
          <>
            Every file needs an <em>owner.</em>
          </>
        }
        text="Hinaya Consultancy brings land advisory, approvals, incentives, finance and insurance under one roof, with one person answerable for all of it."
      />

      {/* STORY */}
      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <p className="display text-3xl leading-[1.15] md:text-[2.75rem]">
              Setting up a unit means dealing with a dozen departments, a bank or two and an insurer.{" "}
              <em>It shouldn&apos;t take a dozen consultants as well.</em>
            </p>
            <div className="mt-10 grid gap-6 text-lg leading-relaxed text-ink-2 md:grid-cols-2">
              <p>
                Industrial projects rarely go wrong on the big decisions. They slow down in the gaps: when the land
                adviser doesn&apos;t talk to the approvals consultant, or when the bank&apos;s questions reach the
                subsidy file three months too late.
              </p>
              <p>
                So we put those disciplines on one team. Finance and compliance professionals, liaison specialists who
                know how each department works, engineers who read drawings the way a scrutiny officer will, and
                insurance advisers who stay on through a claim.
              </p>
            </div>
          </div>
          <aside className="reveal lg:col-span-5">
            <div className="on-dark relative overflow-hidden rounded-[1.75rem] bg-forest p-8 text-paper md:p-10">
              <div className="blueprint-light absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow eyebrow-light">Hinaya at a glance</p>
                <dl className="mt-8 divide-y divide-line-light">
                  {glance.map((g) => (
                    <div key={g.k} className="flex items-baseline justify-between gap-6 py-4">
                      <dt className="font-mono text-xs uppercase tracking-[0.16em] text-paper/55">{g.k}</dt>
                      <dd className="text-right text-lg">{g.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-paper-2 py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we stand by"
            title={
              <>
                Four principles behind <em>every</em> engagement.
              </>
            }
            text="They're simple to say and hard to keep up. They're also the reason clients stay with us after their first project."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.title}
                  className="reveal card-lift flex flex-col rounded-[1.5rem] border border-line bg-paper p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest text-paper">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="display mt-10 text-3xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-2">{p.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="reveal lg:sticky lg:top-36">
              <p className="eyebrow">How we work</p>
              <h2 className="display mt-5 text-4xl md:text-[3.5rem]">
                From first call to <em>final renewal.</em>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
                The same six stages apply whether you need one licence or an entire greenfield project. You&apos;ll
                always know which stage you&apos;re in.
              </p>
              <div className="mt-10 hidden lg:block">
                <StampBadge size={140} />
              </div>
            </div>
          </div>
          <ol className="relative lg:col-span-7">
            <span className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-line" aria-hidden="true" />
            {processSteps.map((s, i) => (
              <li key={s.title} className="reveal relative flex gap-6 pb-10 last:pb-0">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink bg-paper font-mono text-sm">
                  0{i + 1}
                </span>
                <div className="flex-1 rounded-[1.5rem] border border-line bg-paper p-6 transition-colors hover:bg-paper-2 md:p-8">
                  <h3 className="display text-3xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="px-3 md:px-5">
        <div className="on-dark grain relative overflow-hidden rounded-[2rem] bg-ink py-24 text-paper md:rounded-[2.75rem] md:py-28">
          <div className="blueprint-light absolute inset-0" aria-hidden="true" />
          <div className="container-x relative">
            <SectionHeading
              light
              eyebrow="Who we work with"
              title={
                <>
                  Promoters, manufacturers <em>and their advisers.</em>
                </>
              }
              text="Most of our clients are owner-run businesses. Many come to us through their chartered accountant or banker."
            />
            <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-5">
              {clients.map((c) => {
                const Icon = c.icon;
                return (
                  <li key={c.title} className="reveal bg-ink p-7 transition-colors hover:bg-forest">
                    <Icon className="h-6 w-6 text-saffron" strokeWidth={1.6} />
                    <h3 className="mt-8 text-lg font-medium">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/60">{c.text}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-10 flex items-center gap-3 text-paper/70">
              <Landmark className="h-5 w-5 text-saffron" />
              Based at {site.address.line1}, {site.address.line2}.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
