import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleCheck,
  ClipboardCheck,
  Factory,
  MapPin,
  Phone,
  ReceiptText,
  UserRound,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionTitle } from "@/components/SectionTitle";
import { SituationTabs } from "@/components/SituationTabs";
import { homeFaqs, images, industries, reasons, services, site, totalServiceCount } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const highlights = [
  {
    icon: ClipboardCheck,
    title: "End-to-End Support",
    text: "From land check and approvals to subsidy disbursement.",
  },
  {
    icon: UserRound,
    title: "Single Point of Contact",
    text: "One relationship manager answerable for your file.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Fees",
    text: "Our fee and government charges shown separately.",
  },
  {
    icon: MapPin,
    title: "Haryana & NCR",
    text: "Projects across Haryana and the National Capital Region.",
  },
];

export default function HomePage() {
  const serviceCount = `${Math.floor(totalServiceCount / 5) * 5}+`;
  const stats = [
    { value: String(services.length), label: "Service Areas" },
    { value: serviceCount, label: "Services Offered" },
    { value: String(industries.length), label: "Industries Served" },
    { value: "1", label: "Point of Contact" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy-900">
        <Image
          src={images.hero}
          alt="Industrial processing plant"
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/92 via-navy-900/75 to-navy-900/40" />
        <div className="container-x grid items-center gap-12 pb-32 pt-16 md:pt-20 lg:grid-cols-12 lg:pb-40 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-sm border-l-4 border-gold bg-white/10 px-4 py-2 font-heading text-sm font-medium text-white">
              Industrial Approvals &amp; Subsidy Consultants, Gurugram
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.15] !text-white md:text-5xl lg:text-[3.4rem]">
              Approvals, Subsidies &amp; Project Finance for Industries in Haryana
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              Hinaya Consultancy handles the land checks, statutory approvals, government incentives, bank finance
              and insurance that a new or growing unit needs. You deal with one person. We coordinate with the
              departments, banks and insurers.
            </p>
            <ul className="mt-7 grid max-w-2xl gap-3 text-white/90 sm:grid-cols-2">
              {[
                "CLU, building plan & fire NOC",
                "CTE / CTO & factory licence",
                "State & central subsidy claims",
                "Project reports & bank loans",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CircleCheck className="h-5 w-5 shrink-0 text-gold" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/services">Our Services</ButtonLink>
              <a href={site.phoneHref} className="btn btn-outline-white">
                <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-2xl md:p-8 lg:ml-auto">
              <h2 className="text-xl font-bold md:text-2xl">Request a Callback</h2>
              <p className="mt-1.5 text-sm text-muted">
                Share a few details and our team will get in touch to discuss your project.
              </p>
              <span className="mt-4 block h-[3px] w-12 bg-gold" />
              <div className="mt-5">
                <ContactForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 -mt-20">
        <div className="container-x">
          <ul className="grid gap-px overflow-hidden rounded-lg bg-line shadow-[0_20px_50px_-25px_rgb(6_28_58/0.4)] sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 bg-white p-6 md:p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold-50 text-gold-600">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={images.aboutHome}
                alt="Consultant reviewing project documents with a client"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-lg bg-navy-700 px-6 py-5 text-white shadow-xl md:-right-6">
              <p className="font-heading text-3xl font-bold text-gold">{serviceCount}</p>
              <p className="text-sm text-white/85">Services under one roof</p>
            </div>
            <span className="absolute -left-3 -top-3 -z-10 hidden h-32 w-32 rounded-lg bg-gold/25 md:block" />
          </div>

          <div className="pt-6 lg:pt-0">
            <SectionTitle
              label="About Us"
              title="Your Partner for Industrial Approvals and Government Incentives"
            />
            <div className="prose-body mt-6 text-[1.02rem] leading-relaxed text-muted">
              <p>
                Setting up or expanding an industrial unit means dealing with several government departments, banks
                and insurers, often all at once. Delays usually happen in the gaps between them.
              </p>
              <p>
                At Hinaya Consultancy, land advisory, approvals, subsidies, finance and insurance are handled by one
                team. Every client gets a single relationship manager and a clear plan from the first site visit to
                the final renewal.
              </p>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Land due diligence",
                "Statutory approvals",
                "Subsidy & incentive claims",
                "Project reports & loans",
                "Industrial insurance",
                "Licences & registrations",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 font-medium text-navy-900">
                  <CircleCheck className="h-5 w-5 shrink-0 text-gold-600" /> {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="navy" className="mt-9">
              More About Us
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <SectionTitle
            center
            label="Our Services"
            title="Complete Support for Setting Up and Running Your Unit"
            text="Take a single service or hand us the entire project. Either way, you get one point of contact and a written plan."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <article key={s.slug} className="card card-hover group flex flex-col overflow-hidden">
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-navy-900/20" />
                  </div>
                  <div className="relative flex flex-1 flex-col p-6 pt-10">
                    <span className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-md bg-navy-700 text-gold shadow-lg">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
                    <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-body">
                      {s.items.slice(0, 3).map((it) => (
                        <li key={it.name} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {it.name}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services#${s.slug}`}
                      className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-navy-700 hover:text-gold-600"
                    >
                      View Details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-navy-700">
        <div className="container-x grid grid-cols-2 gap-y-8 py-12 md:py-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i % 2 === 1 ? "border-l border-white/15" : ""} ${i === 2 ? "lg:border-l lg:border-white/15" : ""}`}
            >
              <p className="font-heading text-4xl font-bold text-gold md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              label="Why Choose Us"
              title="Why Clients Choose Hinaya Consultancy"
              text="When land, approvals, finance and subsidies sit with different consultants, nobody owns the whole picture. We do."
            />
            <ul className="mt-9 space-y-6">
              {reasons.map((r, i) => (
                <li key={r.title} className="flex gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-navy-700 font-heading text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{r.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src={images.whyUs}
                alt="Engineers inspecting an industrial construction site"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-lg bg-white p-5 shadow-xl md:left-8 md:right-auto">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold text-navy-900">
                <Factory className="h-6 w-6" />
              </span>
              <div>
                <p className="font-heading font-semibold text-navy-900">From land to licence</p>
                <p className="text-sm text-muted">One team for your whole project</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW CAN WE HELP */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <SectionTitle
            center
            label="How Can We Help"
            title="Where Does Your Project Stand Today?"
            text="Select the situation closest to yours to see the questions we usually hear and how we help."
          />
          <div className="mt-12">
            <SituationTabs />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            center
            label="Our Process"
            title="How We Work With You"
            text="Every engagement follows the same clear steps, so you always know what is happening and what comes next."
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              label="Industries We Serve"
              title="Experience Across Sectors"
              text="Each sector has its own approvals and incentives. We know where the common sticking points are."
            />
            <ButtonLink href="/industries" variant="outline" className="shrink-0">
              View All Industries
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <li key={ind.slug}>
                  <Link
                    href={`/industries#${ind.slug}`}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-lg"
                  >
                    <Image
                      src={ind.image}
                      alt={ind.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-gold text-navy-900">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-base font-semibold leading-snug !text-white">{ind.name}</h3>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle
              label="FAQs"
              title="Frequently Asked Questions"
              text="Answers to the questions clients most often ask before getting started."
            />
            <div className="mt-8 rounded-lg bg-navy-700 p-7 text-white">
              <h3 className="text-xl font-semibold !text-white">Still have a question?</h3>
              <p className="mt-2 text-white/75">Speak to our team directly. We are happy to help.</p>
              <a href={site.phoneHref} className="mt-5 flex items-center gap-3 font-heading text-lg font-semibold text-gold">
                <Phone className="h-5 w-5" /> {site.phoneDisplay}
              </a>
              <a href={site.emailHref} className="mt-2 block text-white/85 hover:text-gold">
                {site.email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Faq items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
