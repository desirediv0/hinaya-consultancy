import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CircleCheck, FilePenLine, MessagesSquare, Phone, ReceiptIndianRupee } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CtaBand";
import { PageBanner } from "@/components/PageBanner";
import { SectionTitle } from "@/components/SectionTitle";
import { images, services, site, totalServiceCount } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Land advisory, CLU and building plan approvals, CTE/CTO, Fire NOC, factory licences, MSME subsidies, project reports, bank finance, industrial insurance and business registrations in Haryana.",
  alternates: { canonical: "/services" },
};

const fees = [
  {
    icon: MessagesSquare,
    title: "Initial Discussion",
    text: "We begin with a conversation to understand your project. There is no obligation to proceed.",
  },
  {
    icon: FilePenLine,
    title: "Written Quotation",
    text: "Scope, exclusions, timelines and our professional fee, all in writing before any work begins.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Government Fees at Actuals",
    text: "Statutory fees and department charges are listed separately and billed at actuals.",
  },
];

export default function ServicesPage() {
  const count = `${Math.floor(totalServiceCount / 5) * 5}+`;
  return (
    <>
      <PageBanner
        title="Our Services"
        crumb="Services"
        image={images.bannerServices}
        text={`${count} services across ${services.length} practice areas, delivered by one accountable team.`}
      />

      {/* OVERVIEW */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            center
            label="What We Do"
            title="Everything Your Unit Needs from the Government, the Bank and the Insurer"
            text="Choose a single service or let us manage the entire project. Click a service area to read more."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="card card-hover group flex h-full items-center gap-4 p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-navy-700 text-gold transition-colors group-hover:bg-gold group-hover:text-navy-900">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                        Service {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 block font-heading text-[1.05rem] font-semibold text-navy-900">
                        {s.title}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted transition-colors group-hover:text-gold-600" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* SERVICE DETAILS */}
      {services.map((s, i) => {
        const Icon = s.icon;
        const flip = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`section scroll-mt-28 ${i % 2 === 0 ? "bg-navy-50" : ""}`}
            aria-labelledby={`${s.slug}-title`}
          >
            <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                <div className="lg:sticky lg:top-28">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5 rounded-lg border-l-4 border-gold bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">What you get</p>
                    <p className="mt-1 font-medium leading-relaxed text-navy-900">{s.outcome}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-4 rounded-lg bg-navy-700 p-5 text-white">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-gold text-navy-900">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm text-white/75">Need help with {s.title.toLowerCase()}?</p>
                      <a href={site.phoneHref} className="font-heading text-lg font-semibold hover:text-gold">
                        {site.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-md bg-navy-700 text-gold">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="label">Service {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 id={`${s.slug}-title`} className="mt-5 text-3xl font-bold md:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{s.intro}</p>

                <h3 className="mt-9 text-lg font-semibold">What this service covers</h3>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {s.items.map((item) => (
                    <li key={item.name} className="flex gap-3 rounded-lg border border-line bg-white p-4">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      <div>
                        <p className="font-heading font-semibold text-navy-900">{item.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact" variant="navy" className="mt-8">
                  Enquire About This Service
                </ButtonLink>
              </div>
            </div>
          </section>
        );
      })}

      {/* FEES */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            center
            label="Our Fees"
            title="Clear on Cost Before We Start"
            text="You will never be surprised by an invoice. This is how every engagement is priced."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {fees.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="card card-hover relative p-8">
                <span className="absolute right-6 top-6 font-heading text-4xl font-bold text-navy-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-14 w-14 place-items-center rounded-md bg-gold-50 text-gold-600">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        text="That is completely normal. Tell us about your site and what you plan to do there, and we will work out the list for you."
      />
    </>
  );
}
